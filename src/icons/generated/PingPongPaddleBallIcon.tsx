import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PingPongPaddleBallIconLight as PingPongPaddleBallIconLightClassic, PingPongPaddleBallIconRegular as PingPongPaddleBallIconRegularClassic, PingPongPaddleBallIconSolid as PingPongPaddleBallIconSolidClassic, PingPongPaddleBallIconThin as PingPongPaddleBallIconThinClassic } from "../static/classic/p.js";
import { PingPongPaddleBallIconDefault as PingPongPaddleBallIconDefaultDuotone, PingPongPaddleBallIconLight as PingPongPaddleBallIconLightDuotone, PingPongPaddleBallIconRegular as PingPongPaddleBallIconRegularDuotone, PingPongPaddleBallIconThin as PingPongPaddleBallIconThinDuotone } from "../static/duotone/p.js";
import { PingPongPaddleBallIconLight as PingPongPaddleBallIconLightSharp, PingPongPaddleBallIconRegular as PingPongPaddleBallIconRegularSharp, PingPongPaddleBallIconSolid as PingPongPaddleBallIconSolidSharp, PingPongPaddleBallIconThin as PingPongPaddleBallIconThinSharp } from "../static/sharp/p.js";
import { PingPongPaddleBallIconLight as PingPongPaddleBallIconLightSharpDuotone, PingPongPaddleBallIconRegular as PingPongPaddleBallIconRegularSharpDuotone, PingPongPaddleBallIconSolid as PingPongPaddleBallIconSolidSharpDuotone, PingPongPaddleBallIconThin as PingPongPaddleBallIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PingPongPaddleBallIconLightClassic,
    "regular": PingPongPaddleBallIconRegularClassic,
    "solid": PingPongPaddleBallIconSolidClassic,
    "thin": PingPongPaddleBallIconThinClassic,
  },
  "duotone": {
    "default": PingPongPaddleBallIconDefaultDuotone,
    "light": PingPongPaddleBallIconLightDuotone,
    "regular": PingPongPaddleBallIconRegularDuotone,
    "thin": PingPongPaddleBallIconThinDuotone,
  },
  "sharp": {
    "light": PingPongPaddleBallIconLightSharp,
    "regular": PingPongPaddleBallIconRegularSharp,
    "solid": PingPongPaddleBallIconSolidSharp,
    "thin": PingPongPaddleBallIconThinSharp,
  },
  "sharp-duotone": {
    "light": PingPongPaddleBallIconLightSharpDuotone,
    "regular": PingPongPaddleBallIconRegularSharpDuotone,
    "solid": PingPongPaddleBallIconSolidSharpDuotone,
    "thin": PingPongPaddleBallIconThinSharpDuotone,
  },
};

export const PingPongPaddleBallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
