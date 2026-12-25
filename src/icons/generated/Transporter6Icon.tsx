import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Transporter6IconLight as Transporter6IconLightClassic, Transporter6IconRegular as Transporter6IconRegularClassic, Transporter6IconSolid as Transporter6IconSolidClassic, Transporter6IconThin as Transporter6IconThinClassic } from "../static/classic/t.js";
import { Transporter6IconDefault as Transporter6IconDefaultDuotone, Transporter6IconLight as Transporter6IconLightDuotone, Transporter6IconRegular as Transporter6IconRegularDuotone, Transporter6IconThin as Transporter6IconThinDuotone } from "../static/duotone/t.js";
import { Transporter6IconLight as Transporter6IconLightSharp, Transporter6IconRegular as Transporter6IconRegularSharp, Transporter6IconSolid as Transporter6IconSolidSharp, Transporter6IconThin as Transporter6IconThinSharp } from "../static/sharp/t.js";
import { Transporter6IconLight as Transporter6IconLightSharpDuotone, Transporter6IconRegular as Transporter6IconRegularSharpDuotone, Transporter6IconSolid as Transporter6IconSolidSharpDuotone, Transporter6IconThin as Transporter6IconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Transporter6IconLightClassic,
    "regular": Transporter6IconRegularClassic,
    "solid": Transporter6IconSolidClassic,
    "thin": Transporter6IconThinClassic,
  },
  "duotone": {
    "default": Transporter6IconDefaultDuotone,
    "light": Transporter6IconLightDuotone,
    "regular": Transporter6IconRegularDuotone,
    "thin": Transporter6IconThinDuotone,
  },
  "sharp": {
    "light": Transporter6IconLightSharp,
    "regular": Transporter6IconRegularSharp,
    "solid": Transporter6IconSolidSharp,
    "thin": Transporter6IconThinSharp,
  },
  "sharp-duotone": {
    "light": Transporter6IconLightSharpDuotone,
    "regular": Transporter6IconRegularSharpDuotone,
    "solid": Transporter6IconSolidSharpDuotone,
    "thin": Transporter6IconThinSharpDuotone,
  },
};

export const Transporter6Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
