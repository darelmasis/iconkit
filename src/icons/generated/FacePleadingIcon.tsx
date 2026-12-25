import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FacePleadingIconLight as FacePleadingIconLightClassic, FacePleadingIconRegular as FacePleadingIconRegularClassic, FacePleadingIconSolid as FacePleadingIconSolidClassic, FacePleadingIconThin as FacePleadingIconThinClassic } from "../static/classic/f.js";
import { FacePleadingIconDefault as FacePleadingIconDefaultDuotone, FacePleadingIconLight as FacePleadingIconLightDuotone, FacePleadingIconRegular as FacePleadingIconRegularDuotone, FacePleadingIconThin as FacePleadingIconThinDuotone } from "../static/duotone/f.js";
import { FacePleadingIconLight as FacePleadingIconLightSharp, FacePleadingIconRegular as FacePleadingIconRegularSharp, FacePleadingIconSolid as FacePleadingIconSolidSharp, FacePleadingIconThin as FacePleadingIconThinSharp } from "../static/sharp/f.js";
import { FacePleadingIconLight as FacePleadingIconLightSharpDuotone, FacePleadingIconRegular as FacePleadingIconRegularSharpDuotone, FacePleadingIconSolid as FacePleadingIconSolidSharpDuotone, FacePleadingIconThin as FacePleadingIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FacePleadingIconLightClassic,
    "regular": FacePleadingIconRegularClassic,
    "solid": FacePleadingIconSolidClassic,
    "thin": FacePleadingIconThinClassic,
  },
  "duotone": {
    "default": FacePleadingIconDefaultDuotone,
    "light": FacePleadingIconLightDuotone,
    "regular": FacePleadingIconRegularDuotone,
    "thin": FacePleadingIconThinDuotone,
  },
  "sharp": {
    "light": FacePleadingIconLightSharp,
    "regular": FacePleadingIconRegularSharp,
    "solid": FacePleadingIconSolidSharp,
    "thin": FacePleadingIconThinSharp,
  },
  "sharp-duotone": {
    "light": FacePleadingIconLightSharpDuotone,
    "regular": FacePleadingIconRegularSharpDuotone,
    "solid": FacePleadingIconSolidSharpDuotone,
    "thin": FacePleadingIconThinSharpDuotone,
  },
};

export const FacePleadingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
