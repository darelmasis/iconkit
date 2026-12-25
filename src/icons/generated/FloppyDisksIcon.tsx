import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FloppyDisksIconLight as FloppyDisksIconLightClassic, FloppyDisksIconRegular as FloppyDisksIconRegularClassic, FloppyDisksIconSolid as FloppyDisksIconSolidClassic, FloppyDisksIconThin as FloppyDisksIconThinClassic } from "../static/classic/f.js";
import { FloppyDisksIconDefault as FloppyDisksIconDefaultDuotone, FloppyDisksIconLight as FloppyDisksIconLightDuotone, FloppyDisksIconRegular as FloppyDisksIconRegularDuotone, FloppyDisksIconThin as FloppyDisksIconThinDuotone } from "../static/duotone/f.js";
import { FloppyDisksIconLight as FloppyDisksIconLightSharp, FloppyDisksIconRegular as FloppyDisksIconRegularSharp, FloppyDisksIconSolid as FloppyDisksIconSolidSharp, FloppyDisksIconThin as FloppyDisksIconThinSharp } from "../static/sharp/f.js";
import { FloppyDisksIconLight as FloppyDisksIconLightSharpDuotone, FloppyDisksIconRegular as FloppyDisksIconRegularSharpDuotone, FloppyDisksIconSolid as FloppyDisksIconSolidSharpDuotone, FloppyDisksIconThin as FloppyDisksIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FloppyDisksIconLightClassic,
    "regular": FloppyDisksIconRegularClassic,
    "solid": FloppyDisksIconSolidClassic,
    "thin": FloppyDisksIconThinClassic,
  },
  "duotone": {
    "default": FloppyDisksIconDefaultDuotone,
    "light": FloppyDisksIconLightDuotone,
    "regular": FloppyDisksIconRegularDuotone,
    "thin": FloppyDisksIconThinDuotone,
  },
  "sharp": {
    "light": FloppyDisksIconLightSharp,
    "regular": FloppyDisksIconRegularSharp,
    "solid": FloppyDisksIconSolidSharp,
    "thin": FloppyDisksIconThinSharp,
  },
  "sharp-duotone": {
    "light": FloppyDisksIconLightSharpDuotone,
    "regular": FloppyDisksIconRegularSharpDuotone,
    "solid": FloppyDisksIconSolidSharpDuotone,
    "thin": FloppyDisksIconThinSharpDuotone,
  },
};

export const FloppyDisksIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
