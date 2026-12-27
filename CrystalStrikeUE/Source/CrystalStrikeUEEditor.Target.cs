using UnrealBuildTool;
using System.Collections.Generic;

public class CrystalStrikeUEEditorTarget : TargetRules
{
    public CrystalStrikeUEEditorTarget(TargetInfo Target) : base(Target)
    {
        Type = TargetType.Editor;
        DefaultBuildSettings = BuildSettingsVersion.V5;
        IncludeOrderVersion = EngineIncludeOrderVersion.Unreal5_5;
        ExtraModuleNames.Add("CrystalStrikeUE");
    }
}