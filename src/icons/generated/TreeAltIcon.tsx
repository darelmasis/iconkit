import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TreeAltIconLight as TreeAltIconLightClassic, TreeAltIconRegular as TreeAltIconRegularClassic, TreeAltIconSolid as TreeAltIconSolidClassic, TreeAltIconThin as TreeAltIconThinClassic } from "../static/classic/t.js";
import { TreeAltIconDefault as TreeAltIconDefaultDuotone, TreeAltIconLight as TreeAltIconLightDuotone, TreeAltIconRegular as TreeAltIconRegularDuotone, TreeAltIconThin as TreeAltIconThinDuotone } from "../static/duotone/t.js";
import { TreeAltIconLight as TreeAltIconLightSharp, TreeAltIconRegular as TreeAltIconRegularSharp, TreeAltIconSolid as TreeAltIconSolidSharp, TreeAltIconThin as TreeAltIconThinSharp } from "../static/sharp/t.js";
import { TreeAltIconLight as TreeAltIconLightSharpDuotone, TreeAltIconRegular as TreeAltIconRegularSharpDuotone, TreeAltIconSolid as TreeAltIconSolidSharpDuotone, TreeAltIconThin as TreeAltIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TreeAltIconLightClassic,
    "regular": TreeAltIconRegularClassic,
    "solid": TreeAltIconSolidClassic,
    "thin": TreeAltIconThinClassic,
  },
  "duotone": {
    "default": TreeAltIconDefaultDuotone,
    "light": TreeAltIconLightDuotone,
    "regular": TreeAltIconRegularDuotone,
    "thin": TreeAltIconThinDuotone,
  },
  "sharp": {
    "light": TreeAltIconLightSharp,
    "regular": TreeAltIconRegularSharp,
    "solid": TreeAltIconSolidSharp,
    "thin": TreeAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": TreeAltIconLightSharpDuotone,
    "regular": TreeAltIconRegularSharpDuotone,
    "solid": TreeAltIconSolidSharpDuotone,
    "thin": TreeAltIconThinSharpDuotone,
  },
};

export const TreeAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
