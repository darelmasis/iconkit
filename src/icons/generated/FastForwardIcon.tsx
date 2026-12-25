import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FastForwardIconLight as FastForwardIconLightClassic, FastForwardIconRegular as FastForwardIconRegularClassic, FastForwardIconSolid as FastForwardIconSolidClassic, FastForwardIconThin as FastForwardIconThinClassic } from "../static/classic/f.js";
import { FastForwardIconDefault as FastForwardIconDefaultDuotone, FastForwardIconLight as FastForwardIconLightDuotone, FastForwardIconRegular as FastForwardIconRegularDuotone, FastForwardIconThin as FastForwardIconThinDuotone } from "../static/duotone/f.js";
import { FastForwardIconLight as FastForwardIconLightSharp, FastForwardIconRegular as FastForwardIconRegularSharp, FastForwardIconSolid as FastForwardIconSolidSharp, FastForwardIconThin as FastForwardIconThinSharp } from "../static/sharp/f.js";
import { FastForwardIconLight as FastForwardIconLightSharpDuotone, FastForwardIconRegular as FastForwardIconRegularSharpDuotone, FastForwardIconSolid as FastForwardIconSolidSharpDuotone, FastForwardIconThin as FastForwardIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FastForwardIconLightClassic,
    "regular": FastForwardIconRegularClassic,
    "solid": FastForwardIconSolidClassic,
    "thin": FastForwardIconThinClassic,
  },
  "duotone": {
    "default": FastForwardIconDefaultDuotone,
    "light": FastForwardIconLightDuotone,
    "regular": FastForwardIconRegularDuotone,
    "thin": FastForwardIconThinDuotone,
  },
  "sharp": {
    "light": FastForwardIconLightSharp,
    "regular": FastForwardIconRegularSharp,
    "solid": FastForwardIconSolidSharp,
    "thin": FastForwardIconThinSharp,
  },
  "sharp-duotone": {
    "light": FastForwardIconLightSharpDuotone,
    "regular": FastForwardIconRegularSharpDuotone,
    "solid": FastForwardIconSolidSharpDuotone,
    "thin": FastForwardIconThinSharpDuotone,
  },
};

export const FastForwardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
