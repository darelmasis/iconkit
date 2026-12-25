import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Wifi2IconLight as Wifi2IconLightClassic, Wifi2IconRegular as Wifi2IconRegularClassic, Wifi2IconSolid as Wifi2IconSolidClassic, Wifi2IconThin as Wifi2IconThinClassic } from "../static/classic/w.js";
import { Wifi2IconDefault as Wifi2IconDefaultDuotone, Wifi2IconLight as Wifi2IconLightDuotone, Wifi2IconRegular as Wifi2IconRegularDuotone, Wifi2IconThin as Wifi2IconThinDuotone } from "../static/duotone/w.js";
import { Wifi2IconDuoRegular as Wifi2IconDuoRegularJelly, Wifi2IconFillRegular as Wifi2IconFillRegularJelly, Wifi2IconRegular as Wifi2IconRegularJelly } from "../static/jelly/w.js";
import { Wifi2IconLight as Wifi2IconLightSharp, Wifi2IconRegular as Wifi2IconRegularSharp, Wifi2IconSolid as Wifi2IconSolidSharp, Wifi2IconThin as Wifi2IconThinSharp } from "../static/sharp/w.js";
import { Wifi2IconLight as Wifi2IconLightSharpDuotone, Wifi2IconRegular as Wifi2IconRegularSharpDuotone, Wifi2IconSolid as Wifi2IconSolidSharpDuotone, Wifi2IconThin as Wifi2IconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Wifi2IconLightClassic,
    "regular": Wifi2IconRegularClassic,
    "solid": Wifi2IconSolidClassic,
    "thin": Wifi2IconThinClassic,
  },
  "duotone": {
    "default": Wifi2IconDefaultDuotone,
    "light": Wifi2IconLightDuotone,
    "regular": Wifi2IconRegularDuotone,
    "thin": Wifi2IconThinDuotone,
  },
  "jelly": {
    "duo-regular": Wifi2IconDuoRegularJelly,
    "fill-regular": Wifi2IconFillRegularJelly,
    "regular": Wifi2IconRegularJelly,
  },
  "sharp": {
    "light": Wifi2IconLightSharp,
    "regular": Wifi2IconRegularSharp,
    "solid": Wifi2IconSolidSharp,
    "thin": Wifi2IconThinSharp,
  },
  "sharp-duotone": {
    "light": Wifi2IconLightSharpDuotone,
    "regular": Wifi2IconRegularSharpDuotone,
    "solid": Wifi2IconSolidSharpDuotone,
    "thin": Wifi2IconThinSharpDuotone,
  },
};

export const Wifi2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
