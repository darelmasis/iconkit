import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableCellsRowLockIconLight as TableCellsRowLockIconLightClassic, TableCellsRowLockIconRegular as TableCellsRowLockIconRegularClassic, TableCellsRowLockIconSolid as TableCellsRowLockIconSolidClassic, TableCellsRowLockIconThin as TableCellsRowLockIconThinClassic } from "../static/classic/t.js";
import { TableCellsRowLockIconDefault as TableCellsRowLockIconDefaultDuotone, TableCellsRowLockIconLight as TableCellsRowLockIconLightDuotone, TableCellsRowLockIconRegular as TableCellsRowLockIconRegularDuotone, TableCellsRowLockIconThin as TableCellsRowLockIconThinDuotone } from "../static/duotone/t.js";
import { TableCellsRowLockIconLight as TableCellsRowLockIconLightSharp, TableCellsRowLockIconRegular as TableCellsRowLockIconRegularSharp, TableCellsRowLockIconSolid as TableCellsRowLockIconSolidSharp, TableCellsRowLockIconThin as TableCellsRowLockIconThinSharp } from "../static/sharp/t.js";
import { TableCellsRowLockIconLight as TableCellsRowLockIconLightSharpDuotone, TableCellsRowLockIconRegular as TableCellsRowLockIconRegularSharpDuotone, TableCellsRowLockIconSolid as TableCellsRowLockIconSolidSharpDuotone, TableCellsRowLockIconThin as TableCellsRowLockIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableCellsRowLockIconLightClassic,
    "regular": TableCellsRowLockIconRegularClassic,
    "solid": TableCellsRowLockIconSolidClassic,
    "thin": TableCellsRowLockIconThinClassic,
  },
  "duotone": {
    "default": TableCellsRowLockIconDefaultDuotone,
    "light": TableCellsRowLockIconLightDuotone,
    "regular": TableCellsRowLockIconRegularDuotone,
    "thin": TableCellsRowLockIconThinDuotone,
  },
  "sharp": {
    "light": TableCellsRowLockIconLightSharp,
    "regular": TableCellsRowLockIconRegularSharp,
    "solid": TableCellsRowLockIconSolidSharp,
    "thin": TableCellsRowLockIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableCellsRowLockIconLightSharpDuotone,
    "regular": TableCellsRowLockIconRegularSharpDuotone,
    "solid": TableCellsRowLockIconSolidSharpDuotone,
    "thin": TableCellsRowLockIconThinSharpDuotone,
  },
};

export const TableCellsRowLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
