import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Transporter7IconLight as Transporter7IconLightClassic, Transporter7IconRegular as Transporter7IconRegularClassic, Transporter7IconSolid as Transporter7IconSolidClassic, Transporter7IconThin as Transporter7IconThinClassic } from "../static/classic/t.js";
import { Transporter7IconDefault as Transporter7IconDefaultDuotone, Transporter7IconLight as Transporter7IconLightDuotone, Transporter7IconRegular as Transporter7IconRegularDuotone, Transporter7IconThin as Transporter7IconThinDuotone } from "../static/duotone/t.js";
import { Transporter7IconLight as Transporter7IconLightSharp, Transporter7IconRegular as Transporter7IconRegularSharp, Transporter7IconSolid as Transporter7IconSolidSharp, Transporter7IconThin as Transporter7IconThinSharp } from "../static/sharp/t.js";
import { Transporter7IconLight as Transporter7IconLightSharpDuotone, Transporter7IconRegular as Transporter7IconRegularSharpDuotone, Transporter7IconSolid as Transporter7IconSolidSharpDuotone, Transporter7IconThin as Transporter7IconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Transporter7IconLightClassic,
    "regular": Transporter7IconRegularClassic,
    "solid": Transporter7IconSolidClassic,
    "thin": Transporter7IconThinClassic,
  },
  "duotone": {
    "default": Transporter7IconDefaultDuotone,
    "light": Transporter7IconLightDuotone,
    "regular": Transporter7IconRegularDuotone,
    "thin": Transporter7IconThinDuotone,
  },
  "sharp": {
    "light": Transporter7IconLightSharp,
    "regular": Transporter7IconRegularSharp,
    "solid": Transporter7IconSolidSharp,
    "thin": Transporter7IconThinSharp,
  },
  "sharp-duotone": {
    "light": Transporter7IconLightSharpDuotone,
    "regular": Transporter7IconRegularSharpDuotone,
    "solid": Transporter7IconSolidSharpDuotone,
    "thin": Transporter7IconThinSharpDuotone,
  },
};

export const Transporter7Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
