import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Diamonds4IconLight as Diamonds4IconLightClassic, Diamonds4IconRegular as Diamonds4IconRegularClassic, Diamonds4IconSolid as Diamonds4IconSolidClassic, Diamonds4IconThin as Diamonds4IconThinClassic } from "../static/classic/d.js";
import { Diamonds4IconDefault as Diamonds4IconDefaultDuotone, Diamonds4IconLight as Diamonds4IconLightDuotone, Diamonds4IconRegular as Diamonds4IconRegularDuotone, Diamonds4IconThin as Diamonds4IconThinDuotone } from "../static/duotone/d.js";
import { Diamonds4IconLight as Diamonds4IconLightSharp, Diamonds4IconRegular as Diamonds4IconRegularSharp, Diamonds4IconSolid as Diamonds4IconSolidSharp, Diamonds4IconThin as Diamonds4IconThinSharp } from "../static/sharp/d.js";
import { Diamonds4IconLight as Diamonds4IconLightSharpDuotone, Diamonds4IconRegular as Diamonds4IconRegularSharpDuotone, Diamonds4IconSolid as Diamonds4IconSolidSharpDuotone, Diamonds4IconThin as Diamonds4IconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Diamonds4IconLightClassic,
    "regular": Diamonds4IconRegularClassic,
    "solid": Diamonds4IconSolidClassic,
    "thin": Diamonds4IconThinClassic,
  },
  "duotone": {
    "default": Diamonds4IconDefaultDuotone,
    "light": Diamonds4IconLightDuotone,
    "regular": Diamonds4IconRegularDuotone,
    "thin": Diamonds4IconThinDuotone,
  },
  "sharp": {
    "light": Diamonds4IconLightSharp,
    "regular": Diamonds4IconRegularSharp,
    "solid": Diamonds4IconSolidSharp,
    "thin": Diamonds4IconThinSharp,
  },
  "sharp-duotone": {
    "light": Diamonds4IconLightSharpDuotone,
    "regular": Diamonds4IconRegularSharpDuotone,
    "solid": Diamonds4IconSolidSharpDuotone,
    "thin": Diamonds4IconThinSharpDuotone,
  },
};

export const Diamonds4Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
