import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Transporter5IconLight as Transporter5IconLightClassic, Transporter5IconRegular as Transporter5IconRegularClassic, Transporter5IconSolid as Transporter5IconSolidClassic, Transporter5IconThin as Transporter5IconThinClassic } from "../static/classic/t.js";
import { Transporter5IconDefault as Transporter5IconDefaultDuotone, Transporter5IconLight as Transporter5IconLightDuotone, Transporter5IconRegular as Transporter5IconRegularDuotone, Transporter5IconThin as Transporter5IconThinDuotone } from "../static/duotone/t.js";
import { Transporter5IconLight as Transporter5IconLightSharp, Transporter5IconRegular as Transporter5IconRegularSharp, Transporter5IconSolid as Transporter5IconSolidSharp, Transporter5IconThin as Transporter5IconThinSharp } from "../static/sharp/t.js";
import { Transporter5IconLight as Transporter5IconLightSharpDuotone, Transporter5IconRegular as Transporter5IconRegularSharpDuotone, Transporter5IconSolid as Transporter5IconSolidSharpDuotone, Transporter5IconThin as Transporter5IconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Transporter5IconLightClassic,
    "regular": Transporter5IconRegularClassic,
    "solid": Transporter5IconSolidClassic,
    "thin": Transporter5IconThinClassic,
  },
  "duotone": {
    "default": Transporter5IconDefaultDuotone,
    "light": Transporter5IconLightDuotone,
    "regular": Transporter5IconRegularDuotone,
    "thin": Transporter5IconThinDuotone,
  },
  "sharp": {
    "light": Transporter5IconLightSharp,
    "regular": Transporter5IconRegularSharp,
    "solid": Transporter5IconSolidSharp,
    "thin": Transporter5IconThinSharp,
  },
  "sharp-duotone": {
    "light": Transporter5IconLightSharpDuotone,
    "regular": Transporter5IconRegularSharpDuotone,
    "solid": Transporter5IconSolidSharpDuotone,
    "thin": Transporter5IconThinSharpDuotone,
  },
};

export const Transporter5Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
