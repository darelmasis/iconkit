import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableRowsMergePreviousIconLight as TableRowsMergePreviousIconLightClassic, TableRowsMergePreviousIconRegular as TableRowsMergePreviousIconRegularClassic, TableRowsMergePreviousIconSolid as TableRowsMergePreviousIconSolidClassic, TableRowsMergePreviousIconThin as TableRowsMergePreviousIconThinClassic } from "../static/classic/t.js";
import { TableRowsMergePreviousIconDefault as TableRowsMergePreviousIconDefaultDuotone, TableRowsMergePreviousIconLight as TableRowsMergePreviousIconLightDuotone, TableRowsMergePreviousIconRegular as TableRowsMergePreviousIconRegularDuotone, TableRowsMergePreviousIconThin as TableRowsMergePreviousIconThinDuotone } from "../static/duotone/t.js";
import { TableRowsMergePreviousIconLight as TableRowsMergePreviousIconLightSharp, TableRowsMergePreviousIconRegular as TableRowsMergePreviousIconRegularSharp, TableRowsMergePreviousIconSolid as TableRowsMergePreviousIconSolidSharp, TableRowsMergePreviousIconThin as TableRowsMergePreviousIconThinSharp } from "../static/sharp/t.js";
import { TableRowsMergePreviousIconLight as TableRowsMergePreviousIconLightSharpDuotone, TableRowsMergePreviousIconRegular as TableRowsMergePreviousIconRegularSharpDuotone, TableRowsMergePreviousIconSolid as TableRowsMergePreviousIconSolidSharpDuotone, TableRowsMergePreviousIconThin as TableRowsMergePreviousIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableRowsMergePreviousIconLightClassic,
    "regular": TableRowsMergePreviousIconRegularClassic,
    "solid": TableRowsMergePreviousIconSolidClassic,
    "thin": TableRowsMergePreviousIconThinClassic,
  },
  "duotone": {
    "default": TableRowsMergePreviousIconDefaultDuotone,
    "light": TableRowsMergePreviousIconLightDuotone,
    "regular": TableRowsMergePreviousIconRegularDuotone,
    "thin": TableRowsMergePreviousIconThinDuotone,
  },
  "sharp": {
    "light": TableRowsMergePreviousIconLightSharp,
    "regular": TableRowsMergePreviousIconRegularSharp,
    "solid": TableRowsMergePreviousIconSolidSharp,
    "thin": TableRowsMergePreviousIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableRowsMergePreviousIconLightSharpDuotone,
    "regular": TableRowsMergePreviousIconRegularSharpDuotone,
    "solid": TableRowsMergePreviousIconSolidSharpDuotone,
    "thin": TableRowsMergePreviousIconThinSharpDuotone,
  },
};

export const TableRowsMergePreviousIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
