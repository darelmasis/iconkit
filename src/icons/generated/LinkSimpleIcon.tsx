import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LinkSimpleIconLight as LinkSimpleIconLightClassic, LinkSimpleIconRegular as LinkSimpleIconRegularClassic, LinkSimpleIconSolid as LinkSimpleIconSolidClassic, LinkSimpleIconThin as LinkSimpleIconThinClassic } from "../static/classic/l.js";
import { LinkSimpleIconDefault as LinkSimpleIconDefaultDuotone, LinkSimpleIconLight as LinkSimpleIconLightDuotone, LinkSimpleIconRegular as LinkSimpleIconRegularDuotone, LinkSimpleIconThin as LinkSimpleIconThinDuotone } from "../static/duotone/l.js";
import { LinkSimpleIconLight as LinkSimpleIconLightSharp, LinkSimpleIconRegular as LinkSimpleIconRegularSharp, LinkSimpleIconSolid as LinkSimpleIconSolidSharp, LinkSimpleIconThin as LinkSimpleIconThinSharp } from "../static/sharp/l.js";
import { LinkSimpleIconLight as LinkSimpleIconLightSharpDuotone, LinkSimpleIconRegular as LinkSimpleIconRegularSharpDuotone, LinkSimpleIconSolid as LinkSimpleIconSolidSharpDuotone, LinkSimpleIconThin as LinkSimpleIconThinSharpDuotone } from "../static/sharp-duotone/l.js";
import { LinkSimpleIconDuoSemibold as LinkSimpleIconDuoSemiboldUtility, LinkSimpleIconFillSemibold as LinkSimpleIconFillSemiboldUtility, LinkSimpleIconSemibold as LinkSimpleIconSemiboldUtility } from "../static/utility/l.js";
import { LinkSimpleIconSemibold as LinkSimpleIconSemiboldWhiteboard } from "../static/whiteboard/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LinkSimpleIconLightClassic,
    "regular": LinkSimpleIconRegularClassic,
    "solid": LinkSimpleIconSolidClassic,
    "thin": LinkSimpleIconThinClassic,
  },
  "duotone": {
    "default": LinkSimpleIconDefaultDuotone,
    "light": LinkSimpleIconLightDuotone,
    "regular": LinkSimpleIconRegularDuotone,
    "thin": LinkSimpleIconThinDuotone,
  },
  "sharp": {
    "light": LinkSimpleIconLightSharp,
    "regular": LinkSimpleIconRegularSharp,
    "solid": LinkSimpleIconSolidSharp,
    "thin": LinkSimpleIconThinSharp,
  },
  "sharp-duotone": {
    "light": LinkSimpleIconLightSharpDuotone,
    "regular": LinkSimpleIconRegularSharpDuotone,
    "solid": LinkSimpleIconSolidSharpDuotone,
    "thin": LinkSimpleIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": LinkSimpleIconDuoSemiboldUtility,
    "fill-semibold": LinkSimpleIconFillSemiboldUtility,
    "semibold": LinkSimpleIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": LinkSimpleIconSemiboldWhiteboard,
  },
};

export const LinkSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
