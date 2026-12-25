import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LinkBrokenIconLight as LinkBrokenIconLightClassic, LinkBrokenIconRegular as LinkBrokenIconRegularClassic, LinkBrokenIconSolid as LinkBrokenIconSolidClassic, LinkBrokenIconThin as LinkBrokenIconThinClassic } from "../static/classic/l.js";
import { LinkBrokenIconDefault as LinkBrokenIconDefaultDuotone, LinkBrokenIconLight as LinkBrokenIconLightDuotone, LinkBrokenIconRegular as LinkBrokenIconRegularDuotone, LinkBrokenIconThin as LinkBrokenIconThinDuotone } from "../static/duotone/l.js";
import { LinkBrokenIconLight as LinkBrokenIconLightSharp, LinkBrokenIconRegular as LinkBrokenIconRegularSharp, LinkBrokenIconSolid as LinkBrokenIconSolidSharp, LinkBrokenIconThin as LinkBrokenIconThinSharp } from "../static/sharp/l.js";
import { LinkBrokenIconLight as LinkBrokenIconLightSharpDuotone, LinkBrokenIconRegular as LinkBrokenIconRegularSharpDuotone, LinkBrokenIconSolid as LinkBrokenIconSolidSharpDuotone, LinkBrokenIconThin as LinkBrokenIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LinkBrokenIconLightClassic,
    "regular": LinkBrokenIconRegularClassic,
    "solid": LinkBrokenIconSolidClassic,
    "thin": LinkBrokenIconThinClassic,
  },
  "duotone": {
    "default": LinkBrokenIconDefaultDuotone,
    "light": LinkBrokenIconLightDuotone,
    "regular": LinkBrokenIconRegularDuotone,
    "thin": LinkBrokenIconThinDuotone,
  },
  "sharp": {
    "light": LinkBrokenIconLightSharp,
    "regular": LinkBrokenIconRegularSharp,
    "solid": LinkBrokenIconSolidSharp,
    "thin": LinkBrokenIconThinSharp,
  },
  "sharp-duotone": {
    "light": LinkBrokenIconLightSharpDuotone,
    "regular": LinkBrokenIconRegularSharpDuotone,
    "solid": LinkBrokenIconSolidSharpDuotone,
    "thin": LinkBrokenIconThinSharpDuotone,
  },
};

export const LinkBrokenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
