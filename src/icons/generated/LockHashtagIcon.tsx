import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LockHashtagIconLight as LockHashtagIconLightClassic, LockHashtagIconRegular as LockHashtagIconRegularClassic, LockHashtagIconSolid as LockHashtagIconSolidClassic, LockHashtagIconThin as LockHashtagIconThinClassic } from "../static/classic/l.js";
import { LockHashtagIconDefault as LockHashtagIconDefaultDuotone, LockHashtagIconLight as LockHashtagIconLightDuotone, LockHashtagIconRegular as LockHashtagIconRegularDuotone, LockHashtagIconThin as LockHashtagIconThinDuotone } from "../static/duotone/l.js";
import { LockHashtagIconLight as LockHashtagIconLightSharp, LockHashtagIconRegular as LockHashtagIconRegularSharp, LockHashtagIconSolid as LockHashtagIconSolidSharp, LockHashtagIconThin as LockHashtagIconThinSharp } from "../static/sharp/l.js";
import { LockHashtagIconLight as LockHashtagIconLightSharpDuotone, LockHashtagIconRegular as LockHashtagIconRegularSharpDuotone, LockHashtagIconSolid as LockHashtagIconSolidSharpDuotone, LockHashtagIconThin as LockHashtagIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LockHashtagIconLightClassic,
    "regular": LockHashtagIconRegularClassic,
    "solid": LockHashtagIconSolidClassic,
    "thin": LockHashtagIconThinClassic,
  },
  "duotone": {
    "default": LockHashtagIconDefaultDuotone,
    "light": LockHashtagIconLightDuotone,
    "regular": LockHashtagIconRegularDuotone,
    "thin": LockHashtagIconThinDuotone,
  },
  "sharp": {
    "light": LockHashtagIconLightSharp,
    "regular": LockHashtagIconRegularSharp,
    "solid": LockHashtagIconSolidSharp,
    "thin": LockHashtagIconThinSharp,
  },
  "sharp-duotone": {
    "light": LockHashtagIconLightSharpDuotone,
    "regular": LockHashtagIconRegularSharpDuotone,
    "solid": LockHashtagIconSolidSharpDuotone,
    "thin": LockHashtagIconThinSharpDuotone,
  },
};

export const LockHashtagIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
