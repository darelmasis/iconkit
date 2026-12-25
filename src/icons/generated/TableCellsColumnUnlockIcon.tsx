import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableCellsColumnUnlockIconLight as TableCellsColumnUnlockIconLightClassic, TableCellsColumnUnlockIconRegular as TableCellsColumnUnlockIconRegularClassic, TableCellsColumnUnlockIconSolid as TableCellsColumnUnlockIconSolidClassic, TableCellsColumnUnlockIconThin as TableCellsColumnUnlockIconThinClassic } from "../static/classic/t.js";
import { TableCellsColumnUnlockIconDefault as TableCellsColumnUnlockIconDefaultDuotone, TableCellsColumnUnlockIconLight as TableCellsColumnUnlockIconLightDuotone, TableCellsColumnUnlockIconRegular as TableCellsColumnUnlockIconRegularDuotone, TableCellsColumnUnlockIconThin as TableCellsColumnUnlockIconThinDuotone } from "../static/duotone/t.js";
import { TableCellsColumnUnlockIconLight as TableCellsColumnUnlockIconLightSharp, TableCellsColumnUnlockIconRegular as TableCellsColumnUnlockIconRegularSharp, TableCellsColumnUnlockIconSolid as TableCellsColumnUnlockIconSolidSharp, TableCellsColumnUnlockIconThin as TableCellsColumnUnlockIconThinSharp } from "../static/sharp/t.js";
import { TableCellsColumnUnlockIconLight as TableCellsColumnUnlockIconLightSharpDuotone, TableCellsColumnUnlockIconRegular as TableCellsColumnUnlockIconRegularSharpDuotone, TableCellsColumnUnlockIconSolid as TableCellsColumnUnlockIconSolidSharpDuotone, TableCellsColumnUnlockIconThin as TableCellsColumnUnlockIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableCellsColumnUnlockIconLightClassic,
    "regular": TableCellsColumnUnlockIconRegularClassic,
    "solid": TableCellsColumnUnlockIconSolidClassic,
    "thin": TableCellsColumnUnlockIconThinClassic,
  },
  "duotone": {
    "default": TableCellsColumnUnlockIconDefaultDuotone,
    "light": TableCellsColumnUnlockIconLightDuotone,
    "regular": TableCellsColumnUnlockIconRegularDuotone,
    "thin": TableCellsColumnUnlockIconThinDuotone,
  },
  "sharp": {
    "light": TableCellsColumnUnlockIconLightSharp,
    "regular": TableCellsColumnUnlockIconRegularSharp,
    "solid": TableCellsColumnUnlockIconSolidSharp,
    "thin": TableCellsColumnUnlockIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableCellsColumnUnlockIconLightSharpDuotone,
    "regular": TableCellsColumnUnlockIconRegularSharpDuotone,
    "solid": TableCellsColumnUnlockIconSolidSharpDuotone,
    "thin": TableCellsColumnUnlockIconThinSharpDuotone,
  },
};

export const TableCellsColumnUnlockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
