import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableCellsColumnLockIconLight as TableCellsColumnLockIconLightClassic, TableCellsColumnLockIconRegular as TableCellsColumnLockIconRegularClassic, TableCellsColumnLockIconSolid as TableCellsColumnLockIconSolidClassic, TableCellsColumnLockIconThin as TableCellsColumnLockIconThinClassic } from "../static/classic/t.js";
import { TableCellsColumnLockIconDefault as TableCellsColumnLockIconDefaultDuotone, TableCellsColumnLockIconLight as TableCellsColumnLockIconLightDuotone, TableCellsColumnLockIconRegular as TableCellsColumnLockIconRegularDuotone, TableCellsColumnLockIconThin as TableCellsColumnLockIconThinDuotone } from "../static/duotone/t.js";
import { TableCellsColumnLockIconLight as TableCellsColumnLockIconLightSharp, TableCellsColumnLockIconRegular as TableCellsColumnLockIconRegularSharp, TableCellsColumnLockIconSolid as TableCellsColumnLockIconSolidSharp, TableCellsColumnLockIconThin as TableCellsColumnLockIconThinSharp } from "../static/sharp/t.js";
import { TableCellsColumnLockIconLight as TableCellsColumnLockIconLightSharpDuotone, TableCellsColumnLockIconRegular as TableCellsColumnLockIconRegularSharpDuotone, TableCellsColumnLockIconSolid as TableCellsColumnLockIconSolidSharpDuotone, TableCellsColumnLockIconThin as TableCellsColumnLockIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableCellsColumnLockIconLightClassic,
    "regular": TableCellsColumnLockIconRegularClassic,
    "solid": TableCellsColumnLockIconSolidClassic,
    "thin": TableCellsColumnLockIconThinClassic,
  },
  "duotone": {
    "default": TableCellsColumnLockIconDefaultDuotone,
    "light": TableCellsColumnLockIconLightDuotone,
    "regular": TableCellsColumnLockIconRegularDuotone,
    "thin": TableCellsColumnLockIconThinDuotone,
  },
  "sharp": {
    "light": TableCellsColumnLockIconLightSharp,
    "regular": TableCellsColumnLockIconRegularSharp,
    "solid": TableCellsColumnLockIconSolidSharp,
    "thin": TableCellsColumnLockIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableCellsColumnLockIconLightSharpDuotone,
    "regular": TableCellsColumnLockIconRegularSharpDuotone,
    "solid": TableCellsColumnLockIconSolidSharpDuotone,
    "thin": TableCellsColumnLockIconThinSharpDuotone,
  },
};

export const TableCellsColumnLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
