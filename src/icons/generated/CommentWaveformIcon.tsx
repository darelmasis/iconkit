import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentWaveformIconLight as CommentWaveformIconLightClassic, CommentWaveformIconRegular as CommentWaveformIconRegularClassic, CommentWaveformIconSolid as CommentWaveformIconSolidClassic, CommentWaveformIconThin as CommentWaveformIconThinClassic } from "../static/classic/c.js";
import { CommentWaveformIconDefault as CommentWaveformIconDefaultDuotone, CommentWaveformIconLight as CommentWaveformIconLightDuotone, CommentWaveformIconRegular as CommentWaveformIconRegularDuotone, CommentWaveformIconThin as CommentWaveformIconThinDuotone } from "../static/duotone/c.js";
import { CommentWaveformIconLight as CommentWaveformIconLightSharp, CommentWaveformIconRegular as CommentWaveformIconRegularSharp, CommentWaveformIconSolid as CommentWaveformIconSolidSharp, CommentWaveformIconThin as CommentWaveformIconThinSharp } from "../static/sharp/c.js";
import { CommentWaveformIconLight as CommentWaveformIconLightSharpDuotone, CommentWaveformIconRegular as CommentWaveformIconRegularSharpDuotone, CommentWaveformIconSolid as CommentWaveformIconSolidSharpDuotone, CommentWaveformIconThin as CommentWaveformIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentWaveformIconLightClassic,
    "regular": CommentWaveformIconRegularClassic,
    "solid": CommentWaveformIconSolidClassic,
    "thin": CommentWaveformIconThinClassic,
  },
  "duotone": {
    "default": CommentWaveformIconDefaultDuotone,
    "light": CommentWaveformIconLightDuotone,
    "regular": CommentWaveformIconRegularDuotone,
    "thin": CommentWaveformIconThinDuotone,
  },
  "sharp": {
    "light": CommentWaveformIconLightSharp,
    "regular": CommentWaveformIconRegularSharp,
    "solid": CommentWaveformIconSolidSharp,
    "thin": CommentWaveformIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentWaveformIconLightSharpDuotone,
    "regular": CommentWaveformIconRegularSharpDuotone,
    "solid": CommentWaveformIconSolidSharpDuotone,
    "thin": CommentWaveformIconThinSharpDuotone,
  },
};

export const CommentWaveformIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
