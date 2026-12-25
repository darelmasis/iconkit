import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableColumnsMergeNextIconLight as TableColumnsMergeNextIconLightClassic, TableColumnsMergeNextIconRegular as TableColumnsMergeNextIconRegularClassic, TableColumnsMergeNextIconSolid as TableColumnsMergeNextIconSolidClassic, TableColumnsMergeNextIconThin as TableColumnsMergeNextIconThinClassic } from "../static/classic/t.js";
import { TableColumnsMergeNextIconDefault as TableColumnsMergeNextIconDefaultDuotone, TableColumnsMergeNextIconLight as TableColumnsMergeNextIconLightDuotone, TableColumnsMergeNextIconRegular as TableColumnsMergeNextIconRegularDuotone, TableColumnsMergeNextIconThin as TableColumnsMergeNextIconThinDuotone } from "../static/duotone/t.js";
import { TableColumnsMergeNextIconLight as TableColumnsMergeNextIconLightSharp, TableColumnsMergeNextIconRegular as TableColumnsMergeNextIconRegularSharp, TableColumnsMergeNextIconSolid as TableColumnsMergeNextIconSolidSharp, TableColumnsMergeNextIconThin as TableColumnsMergeNextIconThinSharp } from "../static/sharp/t.js";
import { TableColumnsMergeNextIconLight as TableColumnsMergeNextIconLightSharpDuotone, TableColumnsMergeNextIconRegular as TableColumnsMergeNextIconRegularSharpDuotone, TableColumnsMergeNextIconSolid as TableColumnsMergeNextIconSolidSharpDuotone, TableColumnsMergeNextIconThin as TableColumnsMergeNextIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableColumnsMergeNextIconLightClassic,
    "regular": TableColumnsMergeNextIconRegularClassic,
    "solid": TableColumnsMergeNextIconSolidClassic,
    "thin": TableColumnsMergeNextIconThinClassic,
  },
  "duotone": {
    "default": TableColumnsMergeNextIconDefaultDuotone,
    "light": TableColumnsMergeNextIconLightDuotone,
    "regular": TableColumnsMergeNextIconRegularDuotone,
    "thin": TableColumnsMergeNextIconThinDuotone,
  },
  "sharp": {
    "light": TableColumnsMergeNextIconLightSharp,
    "regular": TableColumnsMergeNextIconRegularSharp,
    "solid": TableColumnsMergeNextIconSolidSharp,
    "thin": TableColumnsMergeNextIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableColumnsMergeNextIconLightSharpDuotone,
    "regular": TableColumnsMergeNextIconRegularSharpDuotone,
    "solid": TableColumnsMergeNextIconSolidSharpDuotone,
    "thin": TableColumnsMergeNextIconThinSharpDuotone,
  },
};

export const TableColumnsMergeNextIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
