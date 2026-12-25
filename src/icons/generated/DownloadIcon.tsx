import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DownloadIconLight as DownloadIconLightClassic, DownloadIconRegular as DownloadIconRegularClassic, DownloadIconSolid as DownloadIconSolidClassic, DownloadIconThin as DownloadIconThinClassic } from "../static/classic/d.js";
import { DownloadIconDefault as DownloadIconDefaultDuotone, DownloadIconLight as DownloadIconLightDuotone, DownloadIconRegular as DownloadIconRegularDuotone, DownloadIconThin as DownloadIconThinDuotone } from "../static/duotone/d.js";
import { DownloadIconLight as DownloadIconLightSharp, DownloadIconRegular as DownloadIconRegularSharp, DownloadIconSolid as DownloadIconSolidSharp, DownloadIconThin as DownloadIconThinSharp } from "../static/sharp/d.js";
import { DownloadIconLight as DownloadIconLightSharpDuotone, DownloadIconRegular as DownloadIconRegularSharpDuotone, DownloadIconSolid as DownloadIconSolidSharpDuotone, DownloadIconThin as DownloadIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DownloadIconLightClassic,
    "regular": DownloadIconRegularClassic,
    "solid": DownloadIconSolidClassic,
    "thin": DownloadIconThinClassic,
  },
  "duotone": {
    "default": DownloadIconDefaultDuotone,
    "light": DownloadIconLightDuotone,
    "regular": DownloadIconRegularDuotone,
    "thin": DownloadIconThinDuotone,
  },
  "sharp": {
    "light": DownloadIconLightSharp,
    "regular": DownloadIconRegularSharp,
    "solid": DownloadIconSolidSharp,
    "thin": DownloadIconThinSharp,
  },
  "sharp-duotone": {
    "light": DownloadIconLightSharpDuotone,
    "regular": DownloadIconRegularSharpDuotone,
    "solid": DownloadIconSolidSharpDuotone,
    "thin": DownloadIconThinSharpDuotone,
  },
};

export const DownloadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
