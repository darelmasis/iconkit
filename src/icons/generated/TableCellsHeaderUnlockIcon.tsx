import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableCellsHeaderUnlockIconLight as TableCellsHeaderUnlockIconLightClassic, TableCellsHeaderUnlockIconRegular as TableCellsHeaderUnlockIconRegularClassic, TableCellsHeaderUnlockIconSolid as TableCellsHeaderUnlockIconSolidClassic, TableCellsHeaderUnlockIconThin as TableCellsHeaderUnlockIconThinClassic } from "../static/classic/t.js";
import { TableCellsHeaderUnlockIconDefault as TableCellsHeaderUnlockIconDefaultDuotone, TableCellsHeaderUnlockIconLight as TableCellsHeaderUnlockIconLightDuotone, TableCellsHeaderUnlockIconRegular as TableCellsHeaderUnlockIconRegularDuotone, TableCellsHeaderUnlockIconThin as TableCellsHeaderUnlockIconThinDuotone } from "../static/duotone/t.js";
import { TableCellsHeaderUnlockIconLight as TableCellsHeaderUnlockIconLightSharp, TableCellsHeaderUnlockIconRegular as TableCellsHeaderUnlockIconRegularSharp, TableCellsHeaderUnlockIconSolid as TableCellsHeaderUnlockIconSolidSharp, TableCellsHeaderUnlockIconThin as TableCellsHeaderUnlockIconThinSharp } from "../static/sharp/t.js";
import { TableCellsHeaderUnlockIconLight as TableCellsHeaderUnlockIconLightSharpDuotone, TableCellsHeaderUnlockIconRegular as TableCellsHeaderUnlockIconRegularSharpDuotone, TableCellsHeaderUnlockIconSolid as TableCellsHeaderUnlockIconSolidSharpDuotone, TableCellsHeaderUnlockIconThin as TableCellsHeaderUnlockIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableCellsHeaderUnlockIconLightClassic,
    "regular": TableCellsHeaderUnlockIconRegularClassic,
    "solid": TableCellsHeaderUnlockIconSolidClassic,
    "thin": TableCellsHeaderUnlockIconThinClassic,
  },
  "duotone": {
    "default": TableCellsHeaderUnlockIconDefaultDuotone,
    "light": TableCellsHeaderUnlockIconLightDuotone,
    "regular": TableCellsHeaderUnlockIconRegularDuotone,
    "thin": TableCellsHeaderUnlockIconThinDuotone,
  },
  "sharp": {
    "light": TableCellsHeaderUnlockIconLightSharp,
    "regular": TableCellsHeaderUnlockIconRegularSharp,
    "solid": TableCellsHeaderUnlockIconSolidSharp,
    "thin": TableCellsHeaderUnlockIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableCellsHeaderUnlockIconLightSharpDuotone,
    "regular": TableCellsHeaderUnlockIconRegularSharpDuotone,
    "solid": TableCellsHeaderUnlockIconSolidSharpDuotone,
    "thin": TableCellsHeaderUnlockIconThinSharpDuotone,
  },
};

export const TableCellsHeaderUnlockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
