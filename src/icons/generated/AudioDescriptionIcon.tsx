import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AudioDescriptionIconLight as AudioDescriptionIconLightClassic, AudioDescriptionIconRegular as AudioDescriptionIconRegularClassic, AudioDescriptionIconSolid as AudioDescriptionIconSolidClassic, AudioDescriptionIconThin as AudioDescriptionIconThinClassic } from "../static/classic/a.js";
import { AudioDescriptionIconDefault as AudioDescriptionIconDefaultDuotone, AudioDescriptionIconLight as AudioDescriptionIconLightDuotone, AudioDescriptionIconRegular as AudioDescriptionIconRegularDuotone, AudioDescriptionIconThin as AudioDescriptionIconThinDuotone } from "../static/duotone/a.js";
import { AudioDescriptionIconLight as AudioDescriptionIconLightSharp, AudioDescriptionIconRegular as AudioDescriptionIconRegularSharp, AudioDescriptionIconSolid as AudioDescriptionIconSolidSharp, AudioDescriptionIconThin as AudioDescriptionIconThinSharp } from "../static/sharp/a.js";
import { AudioDescriptionIconLight as AudioDescriptionIconLightSharpDuotone, AudioDescriptionIconRegular as AudioDescriptionIconRegularSharpDuotone, AudioDescriptionIconSolid as AudioDescriptionIconSolidSharpDuotone, AudioDescriptionIconThin as AudioDescriptionIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AudioDescriptionIconLightClassic,
    "regular": AudioDescriptionIconRegularClassic,
    "solid": AudioDescriptionIconSolidClassic,
    "thin": AudioDescriptionIconThinClassic,
  },
  "duotone": {
    "default": AudioDescriptionIconDefaultDuotone,
    "light": AudioDescriptionIconLightDuotone,
    "regular": AudioDescriptionIconRegularDuotone,
    "thin": AudioDescriptionIconThinDuotone,
  },
  "sharp": {
    "light": AudioDescriptionIconLightSharp,
    "regular": AudioDescriptionIconRegularSharp,
    "solid": AudioDescriptionIconSolidSharp,
    "thin": AudioDescriptionIconThinSharp,
  },
  "sharp-duotone": {
    "light": AudioDescriptionIconLightSharpDuotone,
    "regular": AudioDescriptionIconRegularSharpDuotone,
    "solid": AudioDescriptionIconSolidSharpDuotone,
    "thin": AudioDescriptionIconThinSharpDuotone,
  },
};

export const AudioDescriptionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
