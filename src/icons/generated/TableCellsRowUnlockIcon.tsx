import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableCellsRowUnlockIconLight as TableCellsRowUnlockIconLightClassic, TableCellsRowUnlockIconRegular as TableCellsRowUnlockIconRegularClassic, TableCellsRowUnlockIconSolid as TableCellsRowUnlockIconSolidClassic, TableCellsRowUnlockIconThin as TableCellsRowUnlockIconThinClassic } from "../static/classic/t.js";
import { TableCellsRowUnlockIconDefault as TableCellsRowUnlockIconDefaultDuotone, TableCellsRowUnlockIconLight as TableCellsRowUnlockIconLightDuotone, TableCellsRowUnlockIconRegular as TableCellsRowUnlockIconRegularDuotone, TableCellsRowUnlockIconThin as TableCellsRowUnlockIconThinDuotone } from "../static/duotone/t.js";
import { TableCellsRowUnlockIconLight as TableCellsRowUnlockIconLightSharp, TableCellsRowUnlockIconRegular as TableCellsRowUnlockIconRegularSharp, TableCellsRowUnlockIconSolid as TableCellsRowUnlockIconSolidSharp, TableCellsRowUnlockIconThin as TableCellsRowUnlockIconThinSharp } from "../static/sharp/t.js";
import { TableCellsRowUnlockIconLight as TableCellsRowUnlockIconLightSharpDuotone, TableCellsRowUnlockIconRegular as TableCellsRowUnlockIconRegularSharpDuotone, TableCellsRowUnlockIconSolid as TableCellsRowUnlockIconSolidSharpDuotone, TableCellsRowUnlockIconThin as TableCellsRowUnlockIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableCellsRowUnlockIconLightClassic,
    "regular": TableCellsRowUnlockIconRegularClassic,
    "solid": TableCellsRowUnlockIconSolidClassic,
    "thin": TableCellsRowUnlockIconThinClassic,
  },
  "duotone": {
    "default": TableCellsRowUnlockIconDefaultDuotone,
    "light": TableCellsRowUnlockIconLightDuotone,
    "regular": TableCellsRowUnlockIconRegularDuotone,
    "thin": TableCellsRowUnlockIconThinDuotone,
  },
  "sharp": {
    "light": TableCellsRowUnlockIconLightSharp,
    "regular": TableCellsRowUnlockIconRegularSharp,
    "solid": TableCellsRowUnlockIconSolidSharp,
    "thin": TableCellsRowUnlockIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableCellsRowUnlockIconLightSharpDuotone,
    "regular": TableCellsRowUnlockIconRegularSharpDuotone,
    "solid": TableCellsRowUnlockIconSolidSharpDuotone,
    "thin": TableCellsRowUnlockIconThinSharpDuotone,
  },
};

export const TableCellsRowUnlockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
