import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PipeCollarIconLight as PipeCollarIconLightClassic, PipeCollarIconRegular as PipeCollarIconRegularClassic, PipeCollarIconSolid as PipeCollarIconSolidClassic, PipeCollarIconThin as PipeCollarIconThinClassic } from "../static/classic/p.js";
import { PipeCollarIconDefault as PipeCollarIconDefaultDuotone, PipeCollarIconLight as PipeCollarIconLightDuotone, PipeCollarIconRegular as PipeCollarIconRegularDuotone, PipeCollarIconThin as PipeCollarIconThinDuotone } from "../static/duotone/p.js";
import { PipeCollarIconLight as PipeCollarIconLightSharp, PipeCollarIconRegular as PipeCollarIconRegularSharp, PipeCollarIconSolid as PipeCollarIconSolidSharp, PipeCollarIconThin as PipeCollarIconThinSharp } from "../static/sharp/p.js";
import { PipeCollarIconLight as PipeCollarIconLightSharpDuotone, PipeCollarIconRegular as PipeCollarIconRegularSharpDuotone, PipeCollarIconSolid as PipeCollarIconSolidSharpDuotone, PipeCollarIconThin as PipeCollarIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PipeCollarIconLightClassic,
    "regular": PipeCollarIconRegularClassic,
    "solid": PipeCollarIconSolidClassic,
    "thin": PipeCollarIconThinClassic,
  },
  "duotone": {
    "default": PipeCollarIconDefaultDuotone,
    "light": PipeCollarIconLightDuotone,
    "regular": PipeCollarIconRegularDuotone,
    "thin": PipeCollarIconThinDuotone,
  },
  "sharp": {
    "light": PipeCollarIconLightSharp,
    "regular": PipeCollarIconRegularSharp,
    "solid": PipeCollarIconSolidSharp,
    "thin": PipeCollarIconThinSharp,
  },
  "sharp-duotone": {
    "light": PipeCollarIconLightSharpDuotone,
    "regular": PipeCollarIconRegularSharpDuotone,
    "solid": PipeCollarIconSolidSharpDuotone,
    "thin": PipeCollarIconThinSharpDuotone,
  },
};

export const PipeCollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
