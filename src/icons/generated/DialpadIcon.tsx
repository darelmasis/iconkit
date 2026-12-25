import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DialpadIconLight as DialpadIconLightClassic, DialpadIconRegular as DialpadIconRegularClassic, DialpadIconSolid as DialpadIconSolidClassic, DialpadIconThin as DialpadIconThinClassic } from "../static/classic/d.js";
import { DialpadIconDefault as DialpadIconDefaultDuotone, DialpadIconLight as DialpadIconLightDuotone, DialpadIconRegular as DialpadIconRegularDuotone, DialpadIconThin as DialpadIconThinDuotone } from "../static/duotone/d.js";
import { DialpadIconLight as DialpadIconLightSharp, DialpadIconRegular as DialpadIconRegularSharp, DialpadIconSolid as DialpadIconSolidSharp, DialpadIconThin as DialpadIconThinSharp } from "../static/sharp/d.js";
import { DialpadIconLight as DialpadIconLightSharpDuotone, DialpadIconRegular as DialpadIconRegularSharpDuotone, DialpadIconSolid as DialpadIconSolidSharpDuotone, DialpadIconThin as DialpadIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DialpadIconLightClassic,
    "regular": DialpadIconRegularClassic,
    "solid": DialpadIconSolidClassic,
    "thin": DialpadIconThinClassic,
  },
  "duotone": {
    "default": DialpadIconDefaultDuotone,
    "light": DialpadIconLightDuotone,
    "regular": DialpadIconRegularDuotone,
    "thin": DialpadIconThinDuotone,
  },
  "sharp": {
    "light": DialpadIconLightSharp,
    "regular": DialpadIconRegularSharp,
    "solid": DialpadIconSolidSharp,
    "thin": DialpadIconThinSharp,
  },
  "sharp-duotone": {
    "light": DialpadIconLightSharpDuotone,
    "regular": DialpadIconRegularSharpDuotone,
    "solid": DialpadIconSolidSharpDuotone,
    "thin": DialpadIconThinSharpDuotone,
  },
};

export const DialpadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
