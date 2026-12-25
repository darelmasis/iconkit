import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Transporter2IconLight as Transporter2IconLightClassic, Transporter2IconRegular as Transporter2IconRegularClassic, Transporter2IconSolid as Transporter2IconSolidClassic, Transporter2IconThin as Transporter2IconThinClassic } from "../static/classic/t.js";
import { Transporter2IconDefault as Transporter2IconDefaultDuotone, Transporter2IconLight as Transporter2IconLightDuotone, Transporter2IconRegular as Transporter2IconRegularDuotone, Transporter2IconThin as Transporter2IconThinDuotone } from "../static/duotone/t.js";
import { Transporter2IconLight as Transporter2IconLightSharp, Transporter2IconRegular as Transporter2IconRegularSharp, Transporter2IconSolid as Transporter2IconSolidSharp, Transporter2IconThin as Transporter2IconThinSharp } from "../static/sharp/t.js";
import { Transporter2IconLight as Transporter2IconLightSharpDuotone, Transporter2IconRegular as Transporter2IconRegularSharpDuotone, Transporter2IconSolid as Transporter2IconSolidSharpDuotone, Transporter2IconThin as Transporter2IconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Transporter2IconLightClassic,
    "regular": Transporter2IconRegularClassic,
    "solid": Transporter2IconSolidClassic,
    "thin": Transporter2IconThinClassic,
  },
  "duotone": {
    "default": Transporter2IconDefaultDuotone,
    "light": Transporter2IconLightDuotone,
    "regular": Transporter2IconRegularDuotone,
    "thin": Transporter2IconThinDuotone,
  },
  "sharp": {
    "light": Transporter2IconLightSharp,
    "regular": Transporter2IconRegularSharp,
    "solid": Transporter2IconSolidSharp,
    "thin": Transporter2IconThinSharp,
  },
  "sharp-duotone": {
    "light": Transporter2IconLightSharpDuotone,
    "regular": Transporter2IconRegularSharpDuotone,
    "solid": Transporter2IconSolidSharpDuotone,
    "thin": Transporter2IconThinSharpDuotone,
  },
};

export const Transporter2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
