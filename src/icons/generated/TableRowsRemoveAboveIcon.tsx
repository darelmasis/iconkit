import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableRowsRemoveAboveIconLight as TableRowsRemoveAboveIconLightClassic, TableRowsRemoveAboveIconRegular as TableRowsRemoveAboveIconRegularClassic, TableRowsRemoveAboveIconSolid as TableRowsRemoveAboveIconSolidClassic, TableRowsRemoveAboveIconThin as TableRowsRemoveAboveIconThinClassic } from "../static/classic/t.js";
import { TableRowsRemoveAboveIconDefault as TableRowsRemoveAboveIconDefaultDuotone, TableRowsRemoveAboveIconLight as TableRowsRemoveAboveIconLightDuotone, TableRowsRemoveAboveIconRegular as TableRowsRemoveAboveIconRegularDuotone, TableRowsRemoveAboveIconThin as TableRowsRemoveAboveIconThinDuotone } from "../static/duotone/t.js";
import { TableRowsRemoveAboveIconLight as TableRowsRemoveAboveIconLightSharp, TableRowsRemoveAboveIconRegular as TableRowsRemoveAboveIconRegularSharp, TableRowsRemoveAboveIconSolid as TableRowsRemoveAboveIconSolidSharp, TableRowsRemoveAboveIconThin as TableRowsRemoveAboveIconThinSharp } from "../static/sharp/t.js";
import { TableRowsRemoveAboveIconLight as TableRowsRemoveAboveIconLightSharpDuotone, TableRowsRemoveAboveIconRegular as TableRowsRemoveAboveIconRegularSharpDuotone, TableRowsRemoveAboveIconSolid as TableRowsRemoveAboveIconSolidSharpDuotone, TableRowsRemoveAboveIconThin as TableRowsRemoveAboveIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableRowsRemoveAboveIconLightClassic,
    "regular": TableRowsRemoveAboveIconRegularClassic,
    "solid": TableRowsRemoveAboveIconSolidClassic,
    "thin": TableRowsRemoveAboveIconThinClassic,
  },
  "duotone": {
    "default": TableRowsRemoveAboveIconDefaultDuotone,
    "light": TableRowsRemoveAboveIconLightDuotone,
    "regular": TableRowsRemoveAboveIconRegularDuotone,
    "thin": TableRowsRemoveAboveIconThinDuotone,
  },
  "sharp": {
    "light": TableRowsRemoveAboveIconLightSharp,
    "regular": TableRowsRemoveAboveIconRegularSharp,
    "solid": TableRowsRemoveAboveIconSolidSharp,
    "thin": TableRowsRemoveAboveIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableRowsRemoveAboveIconLightSharpDuotone,
    "regular": TableRowsRemoveAboveIconRegularSharpDuotone,
    "solid": TableRowsRemoveAboveIconSolidSharpDuotone,
    "thin": TableRowsRemoveAboveIconThinSharpDuotone,
  },
};

export const TableRowsRemoveAboveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
