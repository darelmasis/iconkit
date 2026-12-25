import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PictureInPictureIconLight as PictureInPictureIconLightClassic, PictureInPictureIconRegular as PictureInPictureIconRegularClassic, PictureInPictureIconSolid as PictureInPictureIconSolidClassic, PictureInPictureIconThin as PictureInPictureIconThinClassic } from "../static/classic/p.js";
import { PictureInPictureIconDefault as PictureInPictureIconDefaultDuotone, PictureInPictureIconLight as PictureInPictureIconLightDuotone, PictureInPictureIconRegular as PictureInPictureIconRegularDuotone, PictureInPictureIconThin as PictureInPictureIconThinDuotone } from "../static/duotone/p.js";
import { PictureInPictureIconLight as PictureInPictureIconLightSharp, PictureInPictureIconRegular as PictureInPictureIconRegularSharp, PictureInPictureIconSolid as PictureInPictureIconSolidSharp, PictureInPictureIconThin as PictureInPictureIconThinSharp } from "../static/sharp/p.js";
import { PictureInPictureIconLight as PictureInPictureIconLightSharpDuotone, PictureInPictureIconRegular as PictureInPictureIconRegularSharpDuotone, PictureInPictureIconSolid as PictureInPictureIconSolidSharpDuotone, PictureInPictureIconThin as PictureInPictureIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PictureInPictureIconLightClassic,
    "regular": PictureInPictureIconRegularClassic,
    "solid": PictureInPictureIconSolidClassic,
    "thin": PictureInPictureIconThinClassic,
  },
  "duotone": {
    "default": PictureInPictureIconDefaultDuotone,
    "light": PictureInPictureIconLightDuotone,
    "regular": PictureInPictureIconRegularDuotone,
    "thin": PictureInPictureIconThinDuotone,
  },
  "sharp": {
    "light": PictureInPictureIconLightSharp,
    "regular": PictureInPictureIconRegularSharp,
    "solid": PictureInPictureIconSolidSharp,
    "thin": PictureInPictureIconThinSharp,
  },
  "sharp-duotone": {
    "light": PictureInPictureIconLightSharpDuotone,
    "regular": PictureInPictureIconRegularSharpDuotone,
    "solid": PictureInPictureIconSolidSharpDuotone,
    "thin": PictureInPictureIconThinSharpDuotone,
  },
};

export const PictureInPictureIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
