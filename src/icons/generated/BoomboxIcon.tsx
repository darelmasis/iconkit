import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoomboxIconLight as BoomboxIconLightClassic, BoomboxIconRegular as BoomboxIconRegularClassic, BoomboxIconSolid as BoomboxIconSolidClassic, BoomboxIconThin as BoomboxIconThinClassic } from "../static/classic/b.js";
import { BoomboxIconDefault as BoomboxIconDefaultDuotone, BoomboxIconLight as BoomboxIconLightDuotone, BoomboxIconRegular as BoomboxIconRegularDuotone, BoomboxIconThin as BoomboxIconThinDuotone } from "../static/duotone/b.js";
import { BoomboxIconLight as BoomboxIconLightSharp, BoomboxIconRegular as BoomboxIconRegularSharp, BoomboxIconSolid as BoomboxIconSolidSharp, BoomboxIconThin as BoomboxIconThinSharp } from "../static/sharp/b.js";
import { BoomboxIconLight as BoomboxIconLightSharpDuotone, BoomboxIconRegular as BoomboxIconRegularSharpDuotone, BoomboxIconSolid as BoomboxIconSolidSharpDuotone, BoomboxIconThin as BoomboxIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BoomboxIconLightClassic,
    "regular": BoomboxIconRegularClassic,
    "solid": BoomboxIconSolidClassic,
    "thin": BoomboxIconThinClassic,
  },
  "duotone": {
    "default": BoomboxIconDefaultDuotone,
    "light": BoomboxIconLightDuotone,
    "regular": BoomboxIconRegularDuotone,
    "thin": BoomboxIconThinDuotone,
  },
  "sharp": {
    "light": BoomboxIconLightSharp,
    "regular": BoomboxIconRegularSharp,
    "solid": BoomboxIconSolidSharp,
    "thin": BoomboxIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoomboxIconLightSharpDuotone,
    "regular": BoomboxIconRegularSharpDuotone,
    "solid": BoomboxIconSolidSharpDuotone,
    "thin": BoomboxIconThinSharpDuotone,
  },
};

export const BoomboxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
