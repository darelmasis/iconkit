import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UpLeftIconLight as UpLeftIconLightClassic, UpLeftIconRegular as UpLeftIconRegularClassic, UpLeftIconSolid as UpLeftIconSolidClassic, UpLeftIconThin as UpLeftIconThinClassic } from "../static/classic/u.js";
import { UpLeftIconDefault as UpLeftIconDefaultDuotone, UpLeftIconLight as UpLeftIconLightDuotone, UpLeftIconRegular as UpLeftIconRegularDuotone, UpLeftIconThin as UpLeftIconThinDuotone } from "../static/duotone/u.js";
import { UpLeftIconLight as UpLeftIconLightSharp, UpLeftIconRegular as UpLeftIconRegularSharp, UpLeftIconSolid as UpLeftIconSolidSharp, UpLeftIconThin as UpLeftIconThinSharp } from "../static/sharp/u.js";
import { UpLeftIconLight as UpLeftIconLightSharpDuotone, UpLeftIconRegular as UpLeftIconRegularSharpDuotone, UpLeftIconSolid as UpLeftIconSolidSharpDuotone, UpLeftIconThin as UpLeftIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UpLeftIconLightClassic,
    "regular": UpLeftIconRegularClassic,
    "solid": UpLeftIconSolidClassic,
    "thin": UpLeftIconThinClassic,
  },
  "duotone": {
    "default": UpLeftIconDefaultDuotone,
    "light": UpLeftIconLightDuotone,
    "regular": UpLeftIconRegularDuotone,
    "thin": UpLeftIconThinDuotone,
  },
  "sharp": {
    "light": UpLeftIconLightSharp,
    "regular": UpLeftIconRegularSharp,
    "solid": UpLeftIconSolidSharp,
    "thin": UpLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": UpLeftIconLightSharpDuotone,
    "regular": UpLeftIconRegularSharpDuotone,
    "solid": UpLeftIconSolidSharpDuotone,
    "thin": UpLeftIconThinSharpDuotone,
  },
};

export const UpLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
