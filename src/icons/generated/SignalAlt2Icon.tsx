import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SignalAlt2IconLight as SignalAlt2IconLightClassic, SignalAlt2IconRegular as SignalAlt2IconRegularClassic, SignalAlt2IconSolid as SignalAlt2IconSolidClassic, SignalAlt2IconThin as SignalAlt2IconThinClassic } from "../static/classic/s.js";
import { SignalAlt2IconDefault as SignalAlt2IconDefaultDuotone, SignalAlt2IconLight as SignalAlt2IconLightDuotone, SignalAlt2IconRegular as SignalAlt2IconRegularDuotone, SignalAlt2IconThin as SignalAlt2IconThinDuotone } from "../static/duotone/s.js";
import { SignalAlt2IconSolid as SignalAlt2IconSolidEtch } from "../static/etch/s.js";
import { SignalAlt2IconDuoRegular as SignalAlt2IconDuoRegularJelly, SignalAlt2IconFillRegular as SignalAlt2IconFillRegularJelly, SignalAlt2IconRegular as SignalAlt2IconRegularJelly } from "../static/jelly/s.js";
import { SignalAlt2IconDuoSolid as SignalAlt2IconDuoSolidNotdog, SignalAlt2IconSolid as SignalAlt2IconSolidNotdog } from "../static/notdog/s.js";
import { SignalAlt2IconRegular as SignalAlt2IconRegularPixel } from "../static/pixel/s.js";
import { SignalAlt2IconLight as SignalAlt2IconLightSharp, SignalAlt2IconRegular as SignalAlt2IconRegularSharp, SignalAlt2IconSolid as SignalAlt2IconSolidSharp, SignalAlt2IconThin as SignalAlt2IconThinSharp } from "../static/sharp/s.js";
import { SignalAlt2IconLight as SignalAlt2IconLightSharpDuotone, SignalAlt2IconRegular as SignalAlt2IconRegularSharpDuotone, SignalAlt2IconSolid as SignalAlt2IconSolidSharpDuotone, SignalAlt2IconThin as SignalAlt2IconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { SignalAlt2IconDuoRegular as SignalAlt2IconDuoRegularSlab, SignalAlt2IconPressDuoRegular as SignalAlt2IconPressDuoRegularSlab, SignalAlt2IconPressRegular as SignalAlt2IconPressRegularSlab, SignalAlt2IconRegular as SignalAlt2IconRegularSlab } from "../static/slab/s.js";
import { SignalAlt2IconSolid as SignalAlt2IconSolidVellum } from "../static/vellum/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SignalAlt2IconLightClassic,
    "regular": SignalAlt2IconRegularClassic,
    "solid": SignalAlt2IconSolidClassic,
    "thin": SignalAlt2IconThinClassic,
  },
  "duotone": {
    "default": SignalAlt2IconDefaultDuotone,
    "light": SignalAlt2IconLightDuotone,
    "regular": SignalAlt2IconRegularDuotone,
    "thin": SignalAlt2IconThinDuotone,
  },
  "etch": {
    "solid": SignalAlt2IconSolidEtch,
  },
  "jelly": {
    "duo-regular": SignalAlt2IconDuoRegularJelly,
    "fill-regular": SignalAlt2IconFillRegularJelly,
    "regular": SignalAlt2IconRegularJelly,
  },
  "notdog": {
    "duo-solid": SignalAlt2IconDuoSolidNotdog,
    "solid": SignalAlt2IconSolidNotdog,
  },
  "pixel": {
    "regular": SignalAlt2IconRegularPixel,
  },
  "sharp": {
    "light": SignalAlt2IconLightSharp,
    "regular": SignalAlt2IconRegularSharp,
    "solid": SignalAlt2IconSolidSharp,
    "thin": SignalAlt2IconThinSharp,
  },
  "sharp-duotone": {
    "light": SignalAlt2IconLightSharpDuotone,
    "regular": SignalAlt2IconRegularSharpDuotone,
    "solid": SignalAlt2IconSolidSharpDuotone,
    "thin": SignalAlt2IconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": SignalAlt2IconDuoRegularSlab,
    "press-duo-regular": SignalAlt2IconPressDuoRegularSlab,
    "press-regular": SignalAlt2IconPressRegularSlab,
    "regular": SignalAlt2IconRegularSlab,
  },
  "vellum": {
    "solid": SignalAlt2IconSolidVellum,
  },
};

export const SignalAlt2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
