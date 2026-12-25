import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Shop24IconLight as Shop24IconLightClassic, Shop24IconRegular as Shop24IconRegularClassic, Shop24IconSolid as Shop24IconSolidClassic, Shop24IconThin as Shop24IconThinClassic } from "../static/classic/s.js";
import { Shop24IconDefault as Shop24IconDefaultDuotone, Shop24IconLight as Shop24IconLightDuotone, Shop24IconRegular as Shop24IconRegularDuotone, Shop24IconThin as Shop24IconThinDuotone } from "../static/duotone/s.js";
import { Shop24IconLight as Shop24IconLightSharp, Shop24IconRegular as Shop24IconRegularSharp, Shop24IconSolid as Shop24IconSolidSharp, Shop24IconThin as Shop24IconThinSharp } from "../static/sharp/s.js";
import { Shop24IconLight as Shop24IconLightSharpDuotone, Shop24IconRegular as Shop24IconRegularSharpDuotone, Shop24IconSolid as Shop24IconSolidSharpDuotone, Shop24IconThin as Shop24IconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Shop24IconLightClassic,
    "regular": Shop24IconRegularClassic,
    "solid": Shop24IconSolidClassic,
    "thin": Shop24IconThinClassic,
  },
  "duotone": {
    "default": Shop24IconDefaultDuotone,
    "light": Shop24IconLightDuotone,
    "regular": Shop24IconRegularDuotone,
    "thin": Shop24IconThinDuotone,
  },
  "sharp": {
    "light": Shop24IconLightSharp,
    "regular": Shop24IconRegularSharp,
    "solid": Shop24IconSolidSharp,
    "thin": Shop24IconThinSharp,
  },
  "sharp-duotone": {
    "light": Shop24IconLightSharpDuotone,
    "regular": Shop24IconRegularSharpDuotone,
    "solid": Shop24IconSolidSharpDuotone,
    "thin": Shop24IconThinSharpDuotone,
  },
};

export const Shop24Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
