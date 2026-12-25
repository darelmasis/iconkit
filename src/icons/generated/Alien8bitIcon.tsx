import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Alien8bitIconLight as Alien8bitIconLightClassic, Alien8bitIconRegular as Alien8bitIconRegularClassic, Alien8bitIconSolid as Alien8bitIconSolidClassic, Alien8bitIconThin as Alien8bitIconThinClassic } from "../static/classic/a.js";
import { Alien8bitIconDefault as Alien8bitIconDefaultDuotone, Alien8bitIconLight as Alien8bitIconLightDuotone, Alien8bitIconRegular as Alien8bitIconRegularDuotone, Alien8bitIconThin as Alien8bitIconThinDuotone } from "../static/duotone/a.js";
import { Alien8bitIconRegular as Alien8bitIconRegularPixel } from "../static/pixel/a.js";
import { Alien8bitIconLight as Alien8bitIconLightSharp, Alien8bitIconRegular as Alien8bitIconRegularSharp, Alien8bitIconSolid as Alien8bitIconSolidSharp, Alien8bitIconThin as Alien8bitIconThinSharp } from "../static/sharp/a.js";
import { Alien8bitIconLight as Alien8bitIconLightSharpDuotone, Alien8bitIconRegular as Alien8bitIconRegularSharpDuotone, Alien8bitIconSolid as Alien8bitIconSolidSharpDuotone, Alien8bitIconThin as Alien8bitIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Alien8bitIconLightClassic,
    "regular": Alien8bitIconRegularClassic,
    "solid": Alien8bitIconSolidClassic,
    "thin": Alien8bitIconThinClassic,
  },
  "duotone": {
    "default": Alien8bitIconDefaultDuotone,
    "light": Alien8bitIconLightDuotone,
    "regular": Alien8bitIconRegularDuotone,
    "thin": Alien8bitIconThinDuotone,
  },
  "pixel": {
    "regular": Alien8bitIconRegularPixel,
  },
  "sharp": {
    "light": Alien8bitIconLightSharp,
    "regular": Alien8bitIconRegularSharp,
    "solid": Alien8bitIconSolidSharp,
    "thin": Alien8bitIconThinSharp,
  },
  "sharp-duotone": {
    "light": Alien8bitIconLightSharpDuotone,
    "regular": Alien8bitIconRegularSharpDuotone,
    "solid": Alien8bitIconSolidSharpDuotone,
    "thin": Alien8bitIconThinSharpDuotone,
  },
};

export const Alien8bitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
