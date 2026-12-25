import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceLyingIconLight as FaceLyingIconLightClassic, FaceLyingIconRegular as FaceLyingIconRegularClassic, FaceLyingIconSolid as FaceLyingIconSolidClassic, FaceLyingIconThin as FaceLyingIconThinClassic } from "../static/classic/f.js";
import { FaceLyingIconDefault as FaceLyingIconDefaultDuotone, FaceLyingIconLight as FaceLyingIconLightDuotone, FaceLyingIconRegular as FaceLyingIconRegularDuotone, FaceLyingIconThin as FaceLyingIconThinDuotone } from "../static/duotone/f.js";
import { FaceLyingIconLight as FaceLyingIconLightSharp, FaceLyingIconRegular as FaceLyingIconRegularSharp, FaceLyingIconSolid as FaceLyingIconSolidSharp, FaceLyingIconThin as FaceLyingIconThinSharp } from "../static/sharp/f.js";
import { FaceLyingIconLight as FaceLyingIconLightSharpDuotone, FaceLyingIconRegular as FaceLyingIconRegularSharpDuotone, FaceLyingIconSolid as FaceLyingIconSolidSharpDuotone, FaceLyingIconThin as FaceLyingIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceLyingIconLightClassic,
    "regular": FaceLyingIconRegularClassic,
    "solid": FaceLyingIconSolidClassic,
    "thin": FaceLyingIconThinClassic,
  },
  "duotone": {
    "default": FaceLyingIconDefaultDuotone,
    "light": FaceLyingIconLightDuotone,
    "regular": FaceLyingIconRegularDuotone,
    "thin": FaceLyingIconThinDuotone,
  },
  "sharp": {
    "light": FaceLyingIconLightSharp,
    "regular": FaceLyingIconRegularSharp,
    "solid": FaceLyingIconSolidSharp,
    "thin": FaceLyingIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceLyingIconLightSharpDuotone,
    "regular": FaceLyingIconRegularSharpDuotone,
    "solid": FaceLyingIconSolidSharpDuotone,
    "thin": FaceLyingIconThinSharpDuotone,
  },
};

export const FaceLyingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
