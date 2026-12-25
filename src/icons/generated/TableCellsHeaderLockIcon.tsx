import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableCellsHeaderLockIconLight as TableCellsHeaderLockIconLightClassic, TableCellsHeaderLockIconRegular as TableCellsHeaderLockIconRegularClassic, TableCellsHeaderLockIconSolid as TableCellsHeaderLockIconSolidClassic, TableCellsHeaderLockIconThin as TableCellsHeaderLockIconThinClassic } from "../static/classic/t.js";
import { TableCellsHeaderLockIconDefault as TableCellsHeaderLockIconDefaultDuotone, TableCellsHeaderLockIconLight as TableCellsHeaderLockIconLightDuotone, TableCellsHeaderLockIconRegular as TableCellsHeaderLockIconRegularDuotone, TableCellsHeaderLockIconThin as TableCellsHeaderLockIconThinDuotone } from "../static/duotone/t.js";
import { TableCellsHeaderLockIconLight as TableCellsHeaderLockIconLightSharp, TableCellsHeaderLockIconRegular as TableCellsHeaderLockIconRegularSharp, TableCellsHeaderLockIconSolid as TableCellsHeaderLockIconSolidSharp, TableCellsHeaderLockIconThin as TableCellsHeaderLockIconThinSharp } from "../static/sharp/t.js";
import { TableCellsHeaderLockIconLight as TableCellsHeaderLockIconLightSharpDuotone, TableCellsHeaderLockIconRegular as TableCellsHeaderLockIconRegularSharpDuotone, TableCellsHeaderLockIconSolid as TableCellsHeaderLockIconSolidSharpDuotone, TableCellsHeaderLockIconThin as TableCellsHeaderLockIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableCellsHeaderLockIconLightClassic,
    "regular": TableCellsHeaderLockIconRegularClassic,
    "solid": TableCellsHeaderLockIconSolidClassic,
    "thin": TableCellsHeaderLockIconThinClassic,
  },
  "duotone": {
    "default": TableCellsHeaderLockIconDefaultDuotone,
    "light": TableCellsHeaderLockIconLightDuotone,
    "regular": TableCellsHeaderLockIconRegularDuotone,
    "thin": TableCellsHeaderLockIconThinDuotone,
  },
  "sharp": {
    "light": TableCellsHeaderLockIconLightSharp,
    "regular": TableCellsHeaderLockIconRegularSharp,
    "solid": TableCellsHeaderLockIconSolidSharp,
    "thin": TableCellsHeaderLockIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableCellsHeaderLockIconLightSharpDuotone,
    "regular": TableCellsHeaderLockIconRegularSharpDuotone,
    "solid": TableCellsHeaderLockIconSolidSharpDuotone,
    "thin": TableCellsHeaderLockIconThinSharpDuotone,
  },
};

export const TableCellsHeaderLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
