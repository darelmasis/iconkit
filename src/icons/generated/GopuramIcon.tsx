import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GopuramIconLight as GopuramIconLightClassic, GopuramIconRegular as GopuramIconRegularClassic, GopuramIconSolid as GopuramIconSolidClassic, GopuramIconThin as GopuramIconThinClassic } from "../static/classic/g.js";
import { GopuramIconDefault as GopuramIconDefaultDuotone, GopuramIconLight as GopuramIconLightDuotone, GopuramIconRegular as GopuramIconRegularDuotone, GopuramIconThin as GopuramIconThinDuotone } from "../static/duotone/g.js";
import { GopuramIconLight as GopuramIconLightSharp, GopuramIconRegular as GopuramIconRegularSharp, GopuramIconSolid as GopuramIconSolidSharp, GopuramIconThin as GopuramIconThinSharp } from "../static/sharp/g.js";
import { GopuramIconLight as GopuramIconLightSharpDuotone, GopuramIconRegular as GopuramIconRegularSharpDuotone, GopuramIconSolid as GopuramIconSolidSharpDuotone, GopuramIconThin as GopuramIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GopuramIconLightClassic,
    "regular": GopuramIconRegularClassic,
    "solid": GopuramIconSolidClassic,
    "thin": GopuramIconThinClassic,
  },
  "duotone": {
    "default": GopuramIconDefaultDuotone,
    "light": GopuramIconLightDuotone,
    "regular": GopuramIconRegularDuotone,
    "thin": GopuramIconThinDuotone,
  },
  "sharp": {
    "light": GopuramIconLightSharp,
    "regular": GopuramIconRegularSharp,
    "solid": GopuramIconSolidSharp,
    "thin": GopuramIconThinSharp,
  },
  "sharp-duotone": {
    "light": GopuramIconLightSharpDuotone,
    "regular": GopuramIconRegularSharpDuotone,
    "solid": GopuramIconSolidSharpDuotone,
    "thin": GopuramIconThinSharpDuotone,
  },
};

export const GopuramIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
