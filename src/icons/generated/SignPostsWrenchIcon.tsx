import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SignPostsWrenchIconLight as SignPostsWrenchIconLightClassic, SignPostsWrenchIconRegular as SignPostsWrenchIconRegularClassic, SignPostsWrenchIconSolid as SignPostsWrenchIconSolidClassic, SignPostsWrenchIconThin as SignPostsWrenchIconThinClassic } from "../static/classic/s.js";
import { SignPostsWrenchIconDefault as SignPostsWrenchIconDefaultDuotone, SignPostsWrenchIconLight as SignPostsWrenchIconLightDuotone, SignPostsWrenchIconRegular as SignPostsWrenchIconRegularDuotone, SignPostsWrenchIconThin as SignPostsWrenchIconThinDuotone } from "../static/duotone/s.js";
import { SignPostsWrenchIconLight as SignPostsWrenchIconLightSharp, SignPostsWrenchIconRegular as SignPostsWrenchIconRegularSharp, SignPostsWrenchIconSolid as SignPostsWrenchIconSolidSharp, SignPostsWrenchIconThin as SignPostsWrenchIconThinSharp } from "../static/sharp/s.js";
import { SignPostsWrenchIconLight as SignPostsWrenchIconLightSharpDuotone, SignPostsWrenchIconRegular as SignPostsWrenchIconRegularSharpDuotone, SignPostsWrenchIconSolid as SignPostsWrenchIconSolidSharpDuotone, SignPostsWrenchIconThin as SignPostsWrenchIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SignPostsWrenchIconLightClassic,
    "regular": SignPostsWrenchIconRegularClassic,
    "solid": SignPostsWrenchIconSolidClassic,
    "thin": SignPostsWrenchIconThinClassic,
  },
  "duotone": {
    "default": SignPostsWrenchIconDefaultDuotone,
    "light": SignPostsWrenchIconLightDuotone,
    "regular": SignPostsWrenchIconRegularDuotone,
    "thin": SignPostsWrenchIconThinDuotone,
  },
  "sharp": {
    "light": SignPostsWrenchIconLightSharp,
    "regular": SignPostsWrenchIconRegularSharp,
    "solid": SignPostsWrenchIconSolidSharp,
    "thin": SignPostsWrenchIconThinSharp,
  },
  "sharp-duotone": {
    "light": SignPostsWrenchIconLightSharpDuotone,
    "regular": SignPostsWrenchIconRegularSharpDuotone,
    "solid": SignPostsWrenchIconSolidSharpDuotone,
    "thin": SignPostsWrenchIconThinSharpDuotone,
  },
};

export const SignPostsWrenchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
