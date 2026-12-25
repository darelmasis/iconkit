import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableRowsMergeNextIconLight as TableRowsMergeNextIconLightClassic, TableRowsMergeNextIconRegular as TableRowsMergeNextIconRegularClassic, TableRowsMergeNextIconSolid as TableRowsMergeNextIconSolidClassic, TableRowsMergeNextIconThin as TableRowsMergeNextIconThinClassic } from "../static/classic/t.js";
import { TableRowsMergeNextIconDefault as TableRowsMergeNextIconDefaultDuotone, TableRowsMergeNextIconLight as TableRowsMergeNextIconLightDuotone, TableRowsMergeNextIconRegular as TableRowsMergeNextIconRegularDuotone, TableRowsMergeNextIconThin as TableRowsMergeNextIconThinDuotone } from "../static/duotone/t.js";
import { TableRowsMergeNextIconLight as TableRowsMergeNextIconLightSharp, TableRowsMergeNextIconRegular as TableRowsMergeNextIconRegularSharp, TableRowsMergeNextIconSolid as TableRowsMergeNextIconSolidSharp, TableRowsMergeNextIconThin as TableRowsMergeNextIconThinSharp } from "../static/sharp/t.js";
import { TableRowsMergeNextIconLight as TableRowsMergeNextIconLightSharpDuotone, TableRowsMergeNextIconRegular as TableRowsMergeNextIconRegularSharpDuotone, TableRowsMergeNextIconSolid as TableRowsMergeNextIconSolidSharpDuotone, TableRowsMergeNextIconThin as TableRowsMergeNextIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableRowsMergeNextIconLightClassic,
    "regular": TableRowsMergeNextIconRegularClassic,
    "solid": TableRowsMergeNextIconSolidClassic,
    "thin": TableRowsMergeNextIconThinClassic,
  },
  "duotone": {
    "default": TableRowsMergeNextIconDefaultDuotone,
    "light": TableRowsMergeNextIconLightDuotone,
    "regular": TableRowsMergeNextIconRegularDuotone,
    "thin": TableRowsMergeNextIconThinDuotone,
  },
  "sharp": {
    "light": TableRowsMergeNextIconLightSharp,
    "regular": TableRowsMergeNextIconRegularSharp,
    "solid": TableRowsMergeNextIconSolidSharp,
    "thin": TableRowsMergeNextIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableRowsMergeNextIconLightSharpDuotone,
    "regular": TableRowsMergeNextIconRegularSharpDuotone,
    "solid": TableRowsMergeNextIconSolidSharpDuotone,
    "thin": TableRowsMergeNextIconThinSharpDuotone,
  },
};

export const TableRowsMergeNextIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
