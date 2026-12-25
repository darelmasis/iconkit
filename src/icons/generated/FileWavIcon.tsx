import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileWavIconLight as FileWavIconLightClassic, FileWavIconRegular as FileWavIconRegularClassic, FileWavIconSolid as FileWavIconSolidClassic, FileWavIconThin as FileWavIconThinClassic } from "../static/classic/f.js";
import { FileWavIconDefault as FileWavIconDefaultDuotone, FileWavIconLight as FileWavIconLightDuotone, FileWavIconRegular as FileWavIconRegularDuotone, FileWavIconThin as FileWavIconThinDuotone } from "../static/duotone/f.js";
import { FileWavIconLight as FileWavIconLightSharp, FileWavIconRegular as FileWavIconRegularSharp, FileWavIconSolid as FileWavIconSolidSharp, FileWavIconThin as FileWavIconThinSharp } from "../static/sharp/f.js";
import { FileWavIconLight as FileWavIconLightSharpDuotone, FileWavIconRegular as FileWavIconRegularSharpDuotone, FileWavIconSolid as FileWavIconSolidSharpDuotone, FileWavIconThin as FileWavIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileWavIconLightClassic,
    "regular": FileWavIconRegularClassic,
    "solid": FileWavIconSolidClassic,
    "thin": FileWavIconThinClassic,
  },
  "duotone": {
    "default": FileWavIconDefaultDuotone,
    "light": FileWavIconLightDuotone,
    "regular": FileWavIconRegularDuotone,
    "thin": FileWavIconThinDuotone,
  },
  "sharp": {
    "light": FileWavIconLightSharp,
    "regular": FileWavIconRegularSharp,
    "solid": FileWavIconSolidSharp,
    "thin": FileWavIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileWavIconLightSharpDuotone,
    "regular": FileWavIconRegularSharpDuotone,
    "solid": FileWavIconSolidSharpDuotone,
    "thin": FileWavIconThinSharpDuotone,
  },
};

export const FileWavIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
