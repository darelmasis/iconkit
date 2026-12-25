import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UploadIconLight as UploadIconLightClassic, UploadIconRegular as UploadIconRegularClassic, UploadIconSolid as UploadIconSolidClassic, UploadIconThin as UploadIconThinClassic } from "../static/classic/u.js";
import { UploadIconDefault as UploadIconDefaultDuotone, UploadIconLight as UploadIconLightDuotone, UploadIconRegular as UploadIconRegularDuotone, UploadIconThin as UploadIconThinDuotone } from "../static/duotone/u.js";
import { UploadIconLight as UploadIconLightSharp, UploadIconRegular as UploadIconRegularSharp, UploadIconSolid as UploadIconSolidSharp, UploadIconThin as UploadIconThinSharp } from "../static/sharp/u.js";
import { UploadIconLight as UploadIconLightSharpDuotone, UploadIconRegular as UploadIconRegularSharpDuotone, UploadIconSolid as UploadIconSolidSharpDuotone, UploadIconThin as UploadIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UploadIconLightClassic,
    "regular": UploadIconRegularClassic,
    "solid": UploadIconSolidClassic,
    "thin": UploadIconThinClassic,
  },
  "duotone": {
    "default": UploadIconDefaultDuotone,
    "light": UploadIconLightDuotone,
    "regular": UploadIconRegularDuotone,
    "thin": UploadIconThinDuotone,
  },
  "sharp": {
    "light": UploadIconLightSharp,
    "regular": UploadIconRegularSharp,
    "solid": UploadIconSolidSharp,
    "thin": UploadIconThinSharp,
  },
  "sharp-duotone": {
    "light": UploadIconLightSharpDuotone,
    "regular": UploadIconRegularSharpDuotone,
    "solid": UploadIconSolidSharpDuotone,
    "thin": UploadIconThinSharpDuotone,
  },
};

export const UploadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
