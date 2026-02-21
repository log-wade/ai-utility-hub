# APS AppBundle Runbooks — Data Center Workflows

Step-by-step runbooks for building and publishing Design Automation AppBundles for AutoCAD and Revit data center workflows.

---

## Overview

An **AppBundle** packages your plugin/add-in for headless execution in the Design Automation API. Workflow:

1. Develop plugin locally (AutoCAD .NET or Revit add-in)
2. Package as zip (DLL + manifest)
3. Upload to APS OSS
4. Create Activity (engine + command)
5. Submit WorkItems with input files and parameters

---

## AutoCAD: Rack Layout Generator

### Purpose

Generate a parametric data center floor plan with rack symbols in a grid. Input: JSON with rack count, aisle width, tile size. Output: DWG.

### Plugin structure (C# .NET)

```
RackLayoutPlugin/
├── RackLayoutPlugin.csproj
├── Commands/
│   └── CreateRackLayout.cs    # Entry point command
├── Models/
│   └── RackLayoutParams.cs    # JSON deserialization
└── BundlePackage/
    └── PackageContents.xml   # AutoCAD bundle manifest
```

### Command stub (`CreateRackLayout.cs`)

```csharp
using Autodesk.AutoCAD.ApplicationServices;
using Autodesk.AutoCAD.DatabaseServices;
using Autodesk.AutoCAD.Geometry3d;
using System.IO;
using System.Text.Json;

namespace RackLayoutPlugin.Commands
{
    public class CreateRackLayout
    {
        [CommandMethod("CreateRackLayout")]
        public static void Run()
        {
            var doc = Application.DocumentManager.MdiActiveDocument;
            var db = doc.Database;
            var inputPath = Environment.GetEnvironmentVariable("INPUT_JSON") ?? "input.json";
            var outputPath = Environment.GetEnvironmentVariable("OUTPUT_DWG") ?? "output.dwg";

            var json = File.ReadAllText(inputPath);
            var opts = JsonSerializer.Deserialize<RackLayoutParams>(json) ?? new RackLayoutParams();

            using (var tr = db.TransactionManager.StartTransaction())
            {
                var bt = (BlockTable)tr.GetObject(db.BlockTableId, OpenMode.ForRead);
                var btr = (BlockTableRecord)tr.GetObject(bt[BlockTableRecord.ModelSpace], OpenMode.ForWrite);
                // TODO: Create blocks/lines for rack grid based on opts
                tr.Commit();
            }
            doc.SaveAs(outputPath, DwgVersion.Current);
        }
    }

    public class RackLayoutParams
    {
        public int RackCountX { get; set; } = 10;
        public int RackCountY { get; set; } = 5;
        public double AisleWidthMm { get; set; } = 1200;
        public double TileSizeMm { get; set; } = 600;
    }
}
```

### Activity definition (JSON)

```json
{
  "id": "RackLayoutActivity",
  "engine": "Autodesk.AutoCAD+2024",
  "command": {
    "bundle": "RackLayoutPlugin",
    "command": "CreateRackLayout"
  },
  "parameters": {
    "input": { "zip": true, "verb": "get" },
    "output": { "zip": false, "verb": "put" }
  }
}
```

### Build steps

1. Install AutoCAD 2024 + ObjectARX / .NET SDK
2. Build `RackLayoutPlugin` in Release
3. Zip: `RackLayoutPlugin.bundle` (folder with DLLs + PackageContents.xml)
4. Upload via APS CLI or OSS API
5. Create Activity via `POST /v3/activities`

---

## Revit: Parameter Update Add-in

### Purpose

Batch-update shared parameters in a Revit model (e.g. power draw, equipment tags). Input: RVT + JSON mapping. Output: RVT.

### Add-in structure (C# .NET)

```
ParamUpdateAddin/
├── ParamUpdateAddin.csproj
├── App/
│   └── ParamUpdateApplication.cs   # IExternalApplication
└── Commands/
    └── UpdateParamsCommand.cs      # Entry point
```

### Command stub (`UpdateParamsCommand.cs`)

```csharp
using Autodesk.Revit.Attributes;
using Autodesk.Revit.DB;
using Autodesk.Revit.UI;
using System.IO;
using System.Text.Json;

namespace ParamUpdateAddin.Commands
{
    [Transaction(TransactionMode.Manual)]
    public class UpdateParamsCommand : IExternalCommand
    {
        public Result Execute(ExternalCommandData data, ref string message, ElementSet elements)
        {
            var doc = data.Application.ActiveUIDocument.Document;
            var inputJson = Environment.GetEnvironmentVariable("INPUT_JSON") ?? "params.json";

            var json = File.ReadAllText(inputJson);
            var updates = JsonSerializer.Deserialize<ParamUpdate[]>(json) ?? Array.Empty<ParamUpdate>();

            using (var tx = new Transaction(doc, "Update parameters"))
            {
                tx.Start();
                foreach (var u in updates)
                {
                    var el = doc.GetElement(u.ElementId);
                    if (el?.LookupParameter(u.ParameterName) is Parameter p && !p.IsReadOnly)
                        p.Set(u.Value);
                }
                tx.Commit();
            }
            doc.Save();
            return Result.Succeeded;
        }
    }

    public class ParamUpdate
    {
        public string ElementId { get; set; } = "";
        public string ParameterName { get; set; } = "";
        public object Value { get; set; } = 0;
    }
}
```

### Activity definition (JSON)

```json
{
  "id": "ParamUpdateActivity",
  "engine": "Autodesk.Revit+2024",
  "command": {
    "bundle": "ParamUpdateAddin",
    "command": "UpdateParams"
  },
  "parameters": {
    "input": { "zip": true, "verb": "get" },
    "inputJson": { "verb": "get" },
    "output": { "zip": false, "verb": "put" }
  }
}
```

### Build steps

1. Install Revit 2024 + Revit SDK
2. Build `ParamUpdateAddin` in Release
3. Zip the add-in folder (DLLs + add-in manifest)
4. Upload to OSS, create Activity

---

## References

- [AutoCAD Design Automation tutorial](https://aps.autodesk.com/en/docs/design-automation/v3/tutorials/autocad/)
- [Revit Design Automation tutorial](https://aps.autodesk.com/en/docs/design-automation/v3/tutorials/revit/)
- [aps-design-automation-tools](https://github.com/autodesk-platform-services/aps-design-automation-tools) — CLI for inspecting bundles/activities
