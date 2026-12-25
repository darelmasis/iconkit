import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BlanketFireIconLight as BlanketFireIconLightClassic, BlanketFireIconRegular as BlanketFireIconRegularClassic, BlanketFireIconSolid as BlanketFireIconSolidClassic, BlanketFireIconThin as BlanketFireIconThinClassic } from "../static/classic/b.js";
import { BlanketFireIconDefault as BlanketFireIconDefaultDuotone, BlanketFireIconLight as BlanketFireIconLightDuotone, BlanketFireIconRegular as BlanketFireIconRegularDuotone, BlanketFireIconThin as BlanketFireIconThinDuotone } from "../static/duotone/b.js";
import { BlanketFireIconLight as BlanketFireIconLightSharp, BlanketFireIconRegular as BlanketFireIconRegularSharp, BlanketFireIconSolid as BlanketFireIconSolidSharp, BlanketFireIconThin as BlanketFireIconThinSharp } from "../static/sharp/b.js";
import { BlanketFireIconLight as BlanketFireIconLightSharpDuotone, BlanketFireIconRegular as BlanketFireIconRegularSharpDuotone, BlanketFireIconSolid as BlanketFireIconSolidSharpDuotone, BlanketFireIconThin as BlanketFireIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BlanketFireIconLightClassic,
    "regular": BlanketFireIconRegularClassic,
    "solid": BlanketFireIconSolidClassic,
    "thin": BlanketFireIconThinClassic,
  },
  "duotone": {
    "default": BlanketFireIconDefaultDuotone,
    "light": BlanketFireIconLightDuotone,
    "regular": BlanketFireIconRegularDuotone,
    "thin": BlanketFireIconThinDuotone,
  },
  "sharp": {
    "light": BlanketFireIconLightSharp,
    "regular": BlanketFireIconRegularSharp,
    "solid": BlanketFireIconSolidSharp,
    "thin": BlanketFireIconThinSharp,
  },
  "sharp-duotone": {
    "light": BlanketFireIconLightSharpDuotone,
    "regular": BlanketFireIconRegularSharpDuotone,
    "solid": BlanketFireIconSolidSharpDuotone,
    "thin": BlanketFireIconThinSharpDuotone,
  },
};

export const BlanketFireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
