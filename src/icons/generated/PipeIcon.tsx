import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PipeIconLight as PipeIconLightClassic, PipeIconRegular as PipeIconRegularClassic, PipeIconSolid as PipeIconSolidClassic, PipeIconThin as PipeIconThinClassic } from "../static/classic/p.js";
import { PipeIconLight as PipeIconLightDuotone, PipeIconRegular as PipeIconRegularDuotone, PipeIconThin as PipeIconThinDuotone } from "../static/duotone/p.js";
import { PipeIconLight as PipeIconLightSharp, PipeIconRegular as PipeIconRegularSharp, PipeIconSolid as PipeIconSolidSharp, PipeIconThin as PipeIconThinSharp } from "../static/sharp/p.js";
import { PipeIconLight as PipeIconLightSharpDuotone, PipeIconRegular as PipeIconRegularSharpDuotone, PipeIconThin as PipeIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PipeIconLightClassic,
    "regular": PipeIconRegularClassic,
    "solid": PipeIconSolidClassic,
    "thin": PipeIconThinClassic,
  },
  "duotone": {
    "light": PipeIconLightDuotone,
    "regular": PipeIconRegularDuotone,
    "thin": PipeIconThinDuotone,
  },
  "sharp": {
    "light": PipeIconLightSharp,
    "regular": PipeIconRegularSharp,
    "solid": PipeIconSolidSharp,
    "thin": PipeIconThinSharp,
  },
  "sharp-duotone": {
    "light": PipeIconLightSharpDuotone,
    "regular": PipeIconRegularSharpDuotone,
    "thin": PipeIconThinSharpDuotone,
  },
};

export const PipeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
