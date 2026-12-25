import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AtlasIconLight as AtlasIconLightClassic, AtlasIconRegular as AtlasIconRegularClassic, AtlasIconSolid as AtlasIconSolidClassic, AtlasIconThin as AtlasIconThinClassic } from "../static/classic/a.js";
import { AtlasIconDefault as AtlasIconDefaultDuotone, AtlasIconLight as AtlasIconLightDuotone, AtlasIconRegular as AtlasIconRegularDuotone, AtlasIconThin as AtlasIconThinDuotone } from "../static/duotone/a.js";
import { AtlasIconLight as AtlasIconLightSharp, AtlasIconRegular as AtlasIconRegularSharp, AtlasIconSolid as AtlasIconSolidSharp, AtlasIconThin as AtlasIconThinSharp } from "../static/sharp/a.js";
import { AtlasIconLight as AtlasIconLightSharpDuotone, AtlasIconRegular as AtlasIconRegularSharpDuotone, AtlasIconSolid as AtlasIconSolidSharpDuotone, AtlasIconThin as AtlasIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AtlasIconLightClassic,
    "regular": AtlasIconRegularClassic,
    "solid": AtlasIconSolidClassic,
    "thin": AtlasIconThinClassic,
  },
  "duotone": {
    "default": AtlasIconDefaultDuotone,
    "light": AtlasIconLightDuotone,
    "regular": AtlasIconRegularDuotone,
    "thin": AtlasIconThinDuotone,
  },
  "sharp": {
    "light": AtlasIconLightSharp,
    "regular": AtlasIconRegularSharp,
    "solid": AtlasIconSolidSharp,
    "thin": AtlasIconThinSharp,
  },
  "sharp-duotone": {
    "light": AtlasIconLightSharpDuotone,
    "regular": AtlasIconRegularSharpDuotone,
    "solid": AtlasIconSolidSharpDuotone,
    "thin": AtlasIconThinSharpDuotone,
  },
};

export const AtlasIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
