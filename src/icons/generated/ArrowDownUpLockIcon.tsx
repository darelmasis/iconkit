import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowDownUpLockIconLight as ArrowDownUpLockIconLightClassic, ArrowDownUpLockIconRegular as ArrowDownUpLockIconRegularClassic, ArrowDownUpLockIconSolid as ArrowDownUpLockIconSolidClassic, ArrowDownUpLockIconThin as ArrowDownUpLockIconThinClassic } from "../static/classic/a.js";
import { ArrowDownUpLockIconDefault as ArrowDownUpLockIconDefaultDuotone, ArrowDownUpLockIconLight as ArrowDownUpLockIconLightDuotone, ArrowDownUpLockIconRegular as ArrowDownUpLockIconRegularDuotone, ArrowDownUpLockIconThin as ArrowDownUpLockIconThinDuotone } from "../static/duotone/a.js";
import { ArrowDownUpLockIconLight as ArrowDownUpLockIconLightSharp, ArrowDownUpLockIconRegular as ArrowDownUpLockIconRegularSharp, ArrowDownUpLockIconSolid as ArrowDownUpLockIconSolidSharp, ArrowDownUpLockIconThin as ArrowDownUpLockIconThinSharp } from "../static/sharp/a.js";
import { ArrowDownUpLockIconLight as ArrowDownUpLockIconLightSharpDuotone, ArrowDownUpLockIconRegular as ArrowDownUpLockIconRegularSharpDuotone, ArrowDownUpLockIconSolid as ArrowDownUpLockIconSolidSharpDuotone, ArrowDownUpLockIconThin as ArrowDownUpLockIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowDownUpLockIconLightClassic,
    "regular": ArrowDownUpLockIconRegularClassic,
    "solid": ArrowDownUpLockIconSolidClassic,
    "thin": ArrowDownUpLockIconThinClassic,
  },
  "duotone": {
    "default": ArrowDownUpLockIconDefaultDuotone,
    "light": ArrowDownUpLockIconLightDuotone,
    "regular": ArrowDownUpLockIconRegularDuotone,
    "thin": ArrowDownUpLockIconThinDuotone,
  },
  "sharp": {
    "light": ArrowDownUpLockIconLightSharp,
    "regular": ArrowDownUpLockIconRegularSharp,
    "solid": ArrowDownUpLockIconSolidSharp,
    "thin": ArrowDownUpLockIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowDownUpLockIconLightSharpDuotone,
    "regular": ArrowDownUpLockIconRegularSharpDuotone,
    "solid": ArrowDownUpLockIconSolidSharpDuotone,
    "thin": ArrowDownUpLockIconThinSharpDuotone,
  },
};

export const ArrowDownUpLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
