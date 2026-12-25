import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TreeCityIconLight as TreeCityIconLightClassic, TreeCityIconRegular as TreeCityIconRegularClassic, TreeCityIconSolid as TreeCityIconSolidClassic, TreeCityIconThin as TreeCityIconThinClassic } from "../static/classic/t.js";
import { TreeCityIconDefault as TreeCityIconDefaultDuotone, TreeCityIconLight as TreeCityIconLightDuotone, TreeCityIconRegular as TreeCityIconRegularDuotone, TreeCityIconThin as TreeCityIconThinDuotone } from "../static/duotone/t.js";
import { TreeCityIconLight as TreeCityIconLightSharp, TreeCityIconRegular as TreeCityIconRegularSharp, TreeCityIconSolid as TreeCityIconSolidSharp, TreeCityIconThin as TreeCityIconThinSharp } from "../static/sharp/t.js";
import { TreeCityIconLight as TreeCityIconLightSharpDuotone, TreeCityIconRegular as TreeCityIconRegularSharpDuotone, TreeCityIconSolid as TreeCityIconSolidSharpDuotone, TreeCityIconThin as TreeCityIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TreeCityIconLightClassic,
    "regular": TreeCityIconRegularClassic,
    "solid": TreeCityIconSolidClassic,
    "thin": TreeCityIconThinClassic,
  },
  "duotone": {
    "default": TreeCityIconDefaultDuotone,
    "light": TreeCityIconLightDuotone,
    "regular": TreeCityIconRegularDuotone,
    "thin": TreeCityIconThinDuotone,
  },
  "sharp": {
    "light": TreeCityIconLightSharp,
    "regular": TreeCityIconRegularSharp,
    "solid": TreeCityIconSolidSharp,
    "thin": TreeCityIconThinSharp,
  },
  "sharp-duotone": {
    "light": TreeCityIconLightSharpDuotone,
    "regular": TreeCityIconRegularSharpDuotone,
    "solid": TreeCityIconSolidSharpDuotone,
    "thin": TreeCityIconThinSharpDuotone,
  },
};

export const TreeCityIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
