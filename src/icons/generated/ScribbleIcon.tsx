import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ScribbleIconLight as ScribbleIconLightClassic, ScribbleIconRegular as ScribbleIconRegularClassic, ScribbleIconSolid as ScribbleIconSolidClassic, ScribbleIconThin as ScribbleIconThinClassic } from "../static/classic/s.js";
import { ScribbleIconLight as ScribbleIconLightDuotone, ScribbleIconRegular as ScribbleIconRegularDuotone, ScribbleIconThin as ScribbleIconThinDuotone } from "../static/duotone/s.js";
import { ScribbleIconLight as ScribbleIconLightSharp, ScribbleIconRegular as ScribbleIconRegularSharp, ScribbleIconSolid as ScribbleIconSolidSharp, ScribbleIconThin as ScribbleIconThinSharp } from "../static/sharp/s.js";
import { ScribbleIconLight as ScribbleIconLightSharpDuotone, ScribbleIconRegular as ScribbleIconRegularSharpDuotone, ScribbleIconThin as ScribbleIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ScribbleIconLightClassic,
    "regular": ScribbleIconRegularClassic,
    "solid": ScribbleIconSolidClassic,
    "thin": ScribbleIconThinClassic,
  },
  "duotone": {
    "light": ScribbleIconLightDuotone,
    "regular": ScribbleIconRegularDuotone,
    "thin": ScribbleIconThinDuotone,
  },
  "sharp": {
    "light": ScribbleIconLightSharp,
    "regular": ScribbleIconRegularSharp,
    "solid": ScribbleIconSolidSharp,
    "thin": ScribbleIconThinSharp,
  },
  "sharp-duotone": {
    "light": ScribbleIconLightSharpDuotone,
    "regular": ScribbleIconRegularSharpDuotone,
    "thin": ScribbleIconThinSharpDuotone,
  },
};

export const ScribbleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
