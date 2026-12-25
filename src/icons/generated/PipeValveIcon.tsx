import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PipeValveIconLight as PipeValveIconLightClassic, PipeValveIconRegular as PipeValveIconRegularClassic, PipeValveIconSolid as PipeValveIconSolidClassic, PipeValveIconThin as PipeValveIconThinClassic } from "../static/classic/p.js";
import { PipeValveIconDefault as PipeValveIconDefaultDuotone, PipeValveIconLight as PipeValveIconLightDuotone, PipeValveIconRegular as PipeValveIconRegularDuotone, PipeValveIconThin as PipeValveIconThinDuotone } from "../static/duotone/p.js";
import { PipeValveIconLight as PipeValveIconLightSharp, PipeValveIconRegular as PipeValveIconRegularSharp, PipeValveIconSolid as PipeValveIconSolidSharp, PipeValveIconThin as PipeValveIconThinSharp } from "../static/sharp/p.js";
import { PipeValveIconLight as PipeValveIconLightSharpDuotone, PipeValveIconRegular as PipeValveIconRegularSharpDuotone, PipeValveIconSolid as PipeValveIconSolidSharpDuotone, PipeValveIconThin as PipeValveIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PipeValveIconLightClassic,
    "regular": PipeValveIconRegularClassic,
    "solid": PipeValveIconSolidClassic,
    "thin": PipeValveIconThinClassic,
  },
  "duotone": {
    "default": PipeValveIconDefaultDuotone,
    "light": PipeValveIconLightDuotone,
    "regular": PipeValveIconRegularDuotone,
    "thin": PipeValveIconThinDuotone,
  },
  "sharp": {
    "light": PipeValveIconLightSharp,
    "regular": PipeValveIconRegularSharp,
    "solid": PipeValveIconSolidSharp,
    "thin": PipeValveIconThinSharp,
  },
  "sharp-duotone": {
    "light": PipeValveIconLightSharpDuotone,
    "regular": PipeValveIconRegularSharpDuotone,
    "solid": PipeValveIconSolidSharpDuotone,
    "thin": PipeValveIconThinSharpDuotone,
  },
};

export const PipeValveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
