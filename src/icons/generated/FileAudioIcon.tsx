import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileAudioIconLight as FileAudioIconLightClassic, FileAudioIconRegular as FileAudioIconRegularClassic, FileAudioIconSolid as FileAudioIconSolidClassic, FileAudioIconThin as FileAudioIconThinClassic } from "../static/classic/f.js";
import { FileAudioIconDefault as FileAudioIconDefaultDuotone, FileAudioIconLight as FileAudioIconLightDuotone, FileAudioIconRegular as FileAudioIconRegularDuotone, FileAudioIconThin as FileAudioIconThinDuotone } from "../static/duotone/f.js";
import { FileAudioIconLight as FileAudioIconLightSharp, FileAudioIconRegular as FileAudioIconRegularSharp, FileAudioIconSolid as FileAudioIconSolidSharp, FileAudioIconThin as FileAudioIconThinSharp } from "../static/sharp/f.js";
import { FileAudioIconLight as FileAudioIconLightSharpDuotone, FileAudioIconRegular as FileAudioIconRegularSharpDuotone, FileAudioIconSolid as FileAudioIconSolidSharpDuotone, FileAudioIconThin as FileAudioIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileAudioIconLightClassic,
    "regular": FileAudioIconRegularClassic,
    "solid": FileAudioIconSolidClassic,
    "thin": FileAudioIconThinClassic,
  },
  "duotone": {
    "default": FileAudioIconDefaultDuotone,
    "light": FileAudioIconLightDuotone,
    "regular": FileAudioIconRegularDuotone,
    "thin": FileAudioIconThinDuotone,
  },
  "sharp": {
    "light": FileAudioIconLightSharp,
    "regular": FileAudioIconRegularSharp,
    "solid": FileAudioIconSolidSharp,
    "thin": FileAudioIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileAudioIconLightSharpDuotone,
    "regular": FileAudioIconRegularSharpDuotone,
    "solid": FileAudioIconSolidSharpDuotone,
    "thin": FileAudioIconThinSharpDuotone,
  },
};

export const FileAudioIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
