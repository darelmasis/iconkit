import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SendBackIconLight as SendBackIconLightClassic, SendBackIconRegular as SendBackIconRegularClassic, SendBackIconSolid as SendBackIconSolidClassic, SendBackIconThin as SendBackIconThinClassic } from "../static/classic/s.js";
import { SendBackIconDefault as SendBackIconDefaultDuotone, SendBackIconLight as SendBackIconLightDuotone, SendBackIconRegular as SendBackIconRegularDuotone, SendBackIconThin as SendBackIconThinDuotone } from "../static/duotone/s.js";
import { SendBackIconLight as SendBackIconLightSharp, SendBackIconRegular as SendBackIconRegularSharp, SendBackIconSolid as SendBackIconSolidSharp, SendBackIconThin as SendBackIconThinSharp } from "../static/sharp/s.js";
import { SendBackIconLight as SendBackIconLightSharpDuotone, SendBackIconRegular as SendBackIconRegularSharpDuotone, SendBackIconSolid as SendBackIconSolidSharpDuotone, SendBackIconThin as SendBackIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SendBackIconLightClassic,
    "regular": SendBackIconRegularClassic,
    "solid": SendBackIconSolidClassic,
    "thin": SendBackIconThinClassic,
  },
  "duotone": {
    "default": SendBackIconDefaultDuotone,
    "light": SendBackIconLightDuotone,
    "regular": SendBackIconRegularDuotone,
    "thin": SendBackIconThinDuotone,
  },
  "sharp": {
    "light": SendBackIconLightSharp,
    "regular": SendBackIconRegularSharp,
    "solid": SendBackIconSolidSharp,
    "thin": SendBackIconThinSharp,
  },
  "sharp-duotone": {
    "light": SendBackIconLightSharpDuotone,
    "regular": SendBackIconRegularSharpDuotone,
    "solid": SendBackIconSolidSharpDuotone,
    "thin": SendBackIconThinSharpDuotone,
  },
};

export const SendBackIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
