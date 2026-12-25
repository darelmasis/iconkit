import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BlenderPhoneIconLight as BlenderPhoneIconLightClassic, BlenderPhoneIconRegular as BlenderPhoneIconRegularClassic, BlenderPhoneIconSolid as BlenderPhoneIconSolidClassic, BlenderPhoneIconThin as BlenderPhoneIconThinClassic } from "../static/classic/b.js";
import { BlenderPhoneIconDefault as BlenderPhoneIconDefaultDuotone, BlenderPhoneIconLight as BlenderPhoneIconLightDuotone, BlenderPhoneIconRegular as BlenderPhoneIconRegularDuotone, BlenderPhoneIconThin as BlenderPhoneIconThinDuotone } from "../static/duotone/b.js";
import { BlenderPhoneIconLight as BlenderPhoneIconLightSharp, BlenderPhoneIconRegular as BlenderPhoneIconRegularSharp, BlenderPhoneIconSolid as BlenderPhoneIconSolidSharp, BlenderPhoneIconThin as BlenderPhoneIconThinSharp } from "../static/sharp/b.js";
import { BlenderPhoneIconLight as BlenderPhoneIconLightSharpDuotone, BlenderPhoneIconRegular as BlenderPhoneIconRegularSharpDuotone, BlenderPhoneIconSolid as BlenderPhoneIconSolidSharpDuotone, BlenderPhoneIconThin as BlenderPhoneIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BlenderPhoneIconLightClassic,
    "regular": BlenderPhoneIconRegularClassic,
    "solid": BlenderPhoneIconSolidClassic,
    "thin": BlenderPhoneIconThinClassic,
  },
  "duotone": {
    "default": BlenderPhoneIconDefaultDuotone,
    "light": BlenderPhoneIconLightDuotone,
    "regular": BlenderPhoneIconRegularDuotone,
    "thin": BlenderPhoneIconThinDuotone,
  },
  "sharp": {
    "light": BlenderPhoneIconLightSharp,
    "regular": BlenderPhoneIconRegularSharp,
    "solid": BlenderPhoneIconSolidSharp,
    "thin": BlenderPhoneIconThinSharp,
  },
  "sharp-duotone": {
    "light": BlenderPhoneIconLightSharpDuotone,
    "regular": BlenderPhoneIconRegularSharpDuotone,
    "solid": BlenderPhoneIconSolidSharpDuotone,
    "thin": BlenderPhoneIconThinSharpDuotone,
  },
};

export const BlenderPhoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
