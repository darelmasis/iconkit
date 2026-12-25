import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AudioDescriptionSlashIconLight as AudioDescriptionSlashIconLightClassic, AudioDescriptionSlashIconRegular as AudioDescriptionSlashIconRegularClassic, AudioDescriptionSlashIconSolid as AudioDescriptionSlashIconSolidClassic, AudioDescriptionSlashIconThin as AudioDescriptionSlashIconThinClassic } from "../static/classic/a.js";
import { AudioDescriptionSlashIconDefault as AudioDescriptionSlashIconDefaultDuotone, AudioDescriptionSlashIconLight as AudioDescriptionSlashIconLightDuotone, AudioDescriptionSlashIconRegular as AudioDescriptionSlashIconRegularDuotone, AudioDescriptionSlashIconThin as AudioDescriptionSlashIconThinDuotone } from "../static/duotone/a.js";
import { AudioDescriptionSlashIconLight as AudioDescriptionSlashIconLightSharp, AudioDescriptionSlashIconRegular as AudioDescriptionSlashIconRegularSharp, AudioDescriptionSlashIconSolid as AudioDescriptionSlashIconSolidSharp, AudioDescriptionSlashIconThin as AudioDescriptionSlashIconThinSharp } from "../static/sharp/a.js";
import { AudioDescriptionSlashIconLight as AudioDescriptionSlashIconLightSharpDuotone, AudioDescriptionSlashIconRegular as AudioDescriptionSlashIconRegularSharpDuotone, AudioDescriptionSlashIconSolid as AudioDescriptionSlashIconSolidSharpDuotone, AudioDescriptionSlashIconThin as AudioDescriptionSlashIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AudioDescriptionSlashIconLightClassic,
    "regular": AudioDescriptionSlashIconRegularClassic,
    "solid": AudioDescriptionSlashIconSolidClassic,
    "thin": AudioDescriptionSlashIconThinClassic,
  },
  "duotone": {
    "default": AudioDescriptionSlashIconDefaultDuotone,
    "light": AudioDescriptionSlashIconLightDuotone,
    "regular": AudioDescriptionSlashIconRegularDuotone,
    "thin": AudioDescriptionSlashIconThinDuotone,
  },
  "sharp": {
    "light": AudioDescriptionSlashIconLightSharp,
    "regular": AudioDescriptionSlashIconRegularSharp,
    "solid": AudioDescriptionSlashIconSolidSharp,
    "thin": AudioDescriptionSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": AudioDescriptionSlashIconLightSharpDuotone,
    "regular": AudioDescriptionSlashIconRegularSharpDuotone,
    "solid": AudioDescriptionSlashIconSolidSharpDuotone,
    "thin": AudioDescriptionSlashIconThinSharpDuotone,
  },
};

export const AudioDescriptionSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
