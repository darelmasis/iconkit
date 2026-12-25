import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableCellsUnlockIconLight as TableCellsUnlockIconLightClassic, TableCellsUnlockIconRegular as TableCellsUnlockIconRegularClassic, TableCellsUnlockIconSolid as TableCellsUnlockIconSolidClassic, TableCellsUnlockIconThin as TableCellsUnlockIconThinClassic } from "../static/classic/t.js";
import { TableCellsUnlockIconDefault as TableCellsUnlockIconDefaultDuotone, TableCellsUnlockIconLight as TableCellsUnlockIconLightDuotone, TableCellsUnlockIconRegular as TableCellsUnlockIconRegularDuotone, TableCellsUnlockIconThin as TableCellsUnlockIconThinDuotone } from "../static/duotone/t.js";
import { TableCellsUnlockIconLight as TableCellsUnlockIconLightSharp, TableCellsUnlockIconRegular as TableCellsUnlockIconRegularSharp, TableCellsUnlockIconSolid as TableCellsUnlockIconSolidSharp, TableCellsUnlockIconThin as TableCellsUnlockIconThinSharp } from "../static/sharp/t.js";
import { TableCellsUnlockIconLight as TableCellsUnlockIconLightSharpDuotone, TableCellsUnlockIconRegular as TableCellsUnlockIconRegularSharpDuotone, TableCellsUnlockIconSolid as TableCellsUnlockIconSolidSharpDuotone, TableCellsUnlockIconThin as TableCellsUnlockIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableCellsUnlockIconLightClassic,
    "regular": TableCellsUnlockIconRegularClassic,
    "solid": TableCellsUnlockIconSolidClassic,
    "thin": TableCellsUnlockIconThinClassic,
  },
  "duotone": {
    "default": TableCellsUnlockIconDefaultDuotone,
    "light": TableCellsUnlockIconLightDuotone,
    "regular": TableCellsUnlockIconRegularDuotone,
    "thin": TableCellsUnlockIconThinDuotone,
  },
  "sharp": {
    "light": TableCellsUnlockIconLightSharp,
    "regular": TableCellsUnlockIconRegularSharp,
    "solid": TableCellsUnlockIconSolidSharp,
    "thin": TableCellsUnlockIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableCellsUnlockIconLightSharpDuotone,
    "regular": TableCellsUnlockIconRegularSharpDuotone,
    "solid": TableCellsUnlockIconSolidSharpDuotone,
    "thin": TableCellsUnlockIconThinSharpDuotone,
  },
};

export const TableCellsUnlockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
