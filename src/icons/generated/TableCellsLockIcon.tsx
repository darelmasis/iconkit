import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableCellsLockIconLight as TableCellsLockIconLightClassic, TableCellsLockIconRegular as TableCellsLockIconRegularClassic, TableCellsLockIconSolid as TableCellsLockIconSolidClassic, TableCellsLockIconThin as TableCellsLockIconThinClassic } from "../static/classic/t.js";
import { TableCellsLockIconDefault as TableCellsLockIconDefaultDuotone, TableCellsLockIconLight as TableCellsLockIconLightDuotone, TableCellsLockIconRegular as TableCellsLockIconRegularDuotone, TableCellsLockIconThin as TableCellsLockIconThinDuotone } from "../static/duotone/t.js";
import { TableCellsLockIconLight as TableCellsLockIconLightSharp, TableCellsLockIconRegular as TableCellsLockIconRegularSharp, TableCellsLockIconSolid as TableCellsLockIconSolidSharp, TableCellsLockIconThin as TableCellsLockIconThinSharp } from "../static/sharp/t.js";
import { TableCellsLockIconLight as TableCellsLockIconLightSharpDuotone, TableCellsLockIconRegular as TableCellsLockIconRegularSharpDuotone, TableCellsLockIconSolid as TableCellsLockIconSolidSharpDuotone, TableCellsLockIconThin as TableCellsLockIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableCellsLockIconLightClassic,
    "regular": TableCellsLockIconRegularClassic,
    "solid": TableCellsLockIconSolidClassic,
    "thin": TableCellsLockIconThinClassic,
  },
  "duotone": {
    "default": TableCellsLockIconDefaultDuotone,
    "light": TableCellsLockIconLightDuotone,
    "regular": TableCellsLockIconRegularDuotone,
    "thin": TableCellsLockIconThinDuotone,
  },
  "sharp": {
    "light": TableCellsLockIconLightSharp,
    "regular": TableCellsLockIconRegularSharp,
    "solid": TableCellsLockIconSolidSharp,
    "thin": TableCellsLockIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableCellsLockIconLightSharpDuotone,
    "regular": TableCellsLockIconRegularSharpDuotone,
    "solid": TableCellsLockIconSolidSharpDuotone,
    "thin": TableCellsLockIconThinSharpDuotone,
  },
};

export const TableCellsLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
