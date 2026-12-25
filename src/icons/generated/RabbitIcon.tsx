import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RabbitIconLight as RabbitIconLightClassic, RabbitIconRegular as RabbitIconRegularClassic, RabbitIconSolid as RabbitIconSolidClassic, RabbitIconThin as RabbitIconThinClassic } from "../static/classic/r.js";
import { RabbitIconDefault as RabbitIconDefaultDuotone, RabbitIconLight as RabbitIconLightDuotone, RabbitIconRegular as RabbitIconRegularDuotone, RabbitIconThin as RabbitIconThinDuotone } from "../static/duotone/r.js";
import { RabbitIconLight as RabbitIconLightSharp, RabbitIconRegular as RabbitIconRegularSharp, RabbitIconSolid as RabbitIconSolidSharp, RabbitIconThin as RabbitIconThinSharp } from "../static/sharp/r.js";
import { RabbitIconLight as RabbitIconLightSharpDuotone, RabbitIconRegular as RabbitIconRegularSharpDuotone, RabbitIconSolid as RabbitIconSolidSharpDuotone, RabbitIconThin as RabbitIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RabbitIconLightClassic,
    "regular": RabbitIconRegularClassic,
    "solid": RabbitIconSolidClassic,
    "thin": RabbitIconThinClassic,
  },
  "duotone": {
    "default": RabbitIconDefaultDuotone,
    "light": RabbitIconLightDuotone,
    "regular": RabbitIconRegularDuotone,
    "thin": RabbitIconThinDuotone,
  },
  "sharp": {
    "light": RabbitIconLightSharp,
    "regular": RabbitIconRegularSharp,
    "solid": RabbitIconSolidSharp,
    "thin": RabbitIconThinSharp,
  },
  "sharp-duotone": {
    "light": RabbitIconLightSharpDuotone,
    "regular": RabbitIconRegularSharpDuotone,
    "solid": RabbitIconSolidSharpDuotone,
    "thin": RabbitIconThinSharpDuotone,
  },
};

export const RabbitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
