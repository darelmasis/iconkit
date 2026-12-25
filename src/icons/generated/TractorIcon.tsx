import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TractorIconLight as TractorIconLightClassic, TractorIconRegular as TractorIconRegularClassic, TractorIconSolid as TractorIconSolidClassic, TractorIconThin as TractorIconThinClassic } from "../static/classic/t.js";
import { TractorIconDefault as TractorIconDefaultDuotone, TractorIconLight as TractorIconLightDuotone, TractorIconRegular as TractorIconRegularDuotone, TractorIconThin as TractorIconThinDuotone } from "../static/duotone/t.js";
import { TractorIconLight as TractorIconLightSharp, TractorIconRegular as TractorIconRegularSharp, TractorIconSolid as TractorIconSolidSharp, TractorIconThin as TractorIconThinSharp } from "../static/sharp/t.js";
import { TractorIconLight as TractorIconLightSharpDuotone, TractorIconRegular as TractorIconRegularSharpDuotone, TractorIconSolid as TractorIconSolidSharpDuotone, TractorIconThin as TractorIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TractorIconLightClassic,
    "regular": TractorIconRegularClassic,
    "solid": TractorIconSolidClassic,
    "thin": TractorIconThinClassic,
  },
  "duotone": {
    "default": TractorIconDefaultDuotone,
    "light": TractorIconLightDuotone,
    "regular": TractorIconRegularDuotone,
    "thin": TractorIconThinDuotone,
  },
  "sharp": {
    "light": TractorIconLightSharp,
    "regular": TractorIconRegularSharp,
    "solid": TractorIconSolidSharp,
    "thin": TractorIconThinSharp,
  },
  "sharp-duotone": {
    "light": TractorIconLightSharpDuotone,
    "regular": TractorIconRegularSharpDuotone,
    "solid": TractorIconSolidSharpDuotone,
    "thin": TractorIconThinSharpDuotone,
  },
};

export const TractorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
