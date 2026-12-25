import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ScrewdriverIconLight as ScrewdriverIconLightClassic, ScrewdriverIconRegular as ScrewdriverIconRegularClassic, ScrewdriverIconSolid as ScrewdriverIconSolidClassic, ScrewdriverIconThin as ScrewdriverIconThinClassic } from "../static/classic/s.js";
import { ScrewdriverIconDefault as ScrewdriverIconDefaultDuotone, ScrewdriverIconLight as ScrewdriverIconLightDuotone, ScrewdriverIconRegular as ScrewdriverIconRegularDuotone, ScrewdriverIconThin as ScrewdriverIconThinDuotone } from "../static/duotone/s.js";
import { ScrewdriverIconLight as ScrewdriverIconLightSharp, ScrewdriverIconRegular as ScrewdriverIconRegularSharp, ScrewdriverIconSolid as ScrewdriverIconSolidSharp, ScrewdriverIconThin as ScrewdriverIconThinSharp } from "../static/sharp/s.js";
import { ScrewdriverIconLight as ScrewdriverIconLightSharpDuotone, ScrewdriverIconRegular as ScrewdriverIconRegularSharpDuotone, ScrewdriverIconSolid as ScrewdriverIconSolidSharpDuotone, ScrewdriverIconThin as ScrewdriverIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ScrewdriverIconLightClassic,
    "regular": ScrewdriverIconRegularClassic,
    "solid": ScrewdriverIconSolidClassic,
    "thin": ScrewdriverIconThinClassic,
  },
  "duotone": {
    "default": ScrewdriverIconDefaultDuotone,
    "light": ScrewdriverIconLightDuotone,
    "regular": ScrewdriverIconRegularDuotone,
    "thin": ScrewdriverIconThinDuotone,
  },
  "sharp": {
    "light": ScrewdriverIconLightSharp,
    "regular": ScrewdriverIconRegularSharp,
    "solid": ScrewdriverIconSolidSharp,
    "thin": ScrewdriverIconThinSharp,
  },
  "sharp-duotone": {
    "light": ScrewdriverIconLightSharpDuotone,
    "regular": ScrewdriverIconRegularSharpDuotone,
    "solid": ScrewdriverIconSolidSharpDuotone,
    "thin": ScrewdriverIconThinSharpDuotone,
  },
};

export const ScrewdriverIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
