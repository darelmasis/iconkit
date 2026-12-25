import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SignalAltSlashIconLight as SignalAltSlashIconLightClassic, SignalAltSlashIconRegular as SignalAltSlashIconRegularClassic, SignalAltSlashIconSolid as SignalAltSlashIconSolidClassic, SignalAltSlashIconThin as SignalAltSlashIconThinClassic } from "../static/classic/s.js";
import { SignalAltSlashIconDefault as SignalAltSlashIconDefaultDuotone, SignalAltSlashIconLight as SignalAltSlashIconLightDuotone, SignalAltSlashIconRegular as SignalAltSlashIconRegularDuotone, SignalAltSlashIconThin as SignalAltSlashIconThinDuotone } from "../static/duotone/s.js";
import { SignalAltSlashIconSolid as SignalAltSlashIconSolidEtch } from "../static/etch/s.js";
import { SignalAltSlashIconDuoRegular as SignalAltSlashIconDuoRegularJelly, SignalAltSlashIconFillRegular as SignalAltSlashIconFillRegularJelly, SignalAltSlashIconRegular as SignalAltSlashIconRegularJelly } from "../static/jelly/s.js";
import { SignalAltSlashIconDuoSolid as SignalAltSlashIconDuoSolidNotdog, SignalAltSlashIconSolid as SignalAltSlashIconSolidNotdog } from "../static/notdog/s.js";
import { SignalAltSlashIconLight as SignalAltSlashIconLightSharp, SignalAltSlashIconRegular as SignalAltSlashIconRegularSharp, SignalAltSlashIconSolid as SignalAltSlashIconSolidSharp, SignalAltSlashIconThin as SignalAltSlashIconThinSharp } from "../static/sharp/s.js";
import { SignalAltSlashIconLight as SignalAltSlashIconLightSharpDuotone, SignalAltSlashIconRegular as SignalAltSlashIconRegularSharpDuotone, SignalAltSlashIconSolid as SignalAltSlashIconSolidSharpDuotone, SignalAltSlashIconThin as SignalAltSlashIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { SignalAltSlashIconDuoRegular as SignalAltSlashIconDuoRegularSlab, SignalAltSlashIconPressDuoRegular as SignalAltSlashIconPressDuoRegularSlab, SignalAltSlashIconPressRegular as SignalAltSlashIconPressRegularSlab, SignalAltSlashIconRegular as SignalAltSlashIconRegularSlab } from "../static/slab/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SignalAltSlashIconLightClassic,
    "regular": SignalAltSlashIconRegularClassic,
    "solid": SignalAltSlashIconSolidClassic,
    "thin": SignalAltSlashIconThinClassic,
  },
  "duotone": {
    "default": SignalAltSlashIconDefaultDuotone,
    "light": SignalAltSlashIconLightDuotone,
    "regular": SignalAltSlashIconRegularDuotone,
    "thin": SignalAltSlashIconThinDuotone,
  },
  "etch": {
    "solid": SignalAltSlashIconSolidEtch,
  },
  "jelly": {
    "duo-regular": SignalAltSlashIconDuoRegularJelly,
    "fill-regular": SignalAltSlashIconFillRegularJelly,
    "regular": SignalAltSlashIconRegularJelly,
  },
  "notdog": {
    "duo-solid": SignalAltSlashIconDuoSolidNotdog,
    "solid": SignalAltSlashIconSolidNotdog,
  },
  "sharp": {
    "light": SignalAltSlashIconLightSharp,
    "regular": SignalAltSlashIconRegularSharp,
    "solid": SignalAltSlashIconSolidSharp,
    "thin": SignalAltSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": SignalAltSlashIconLightSharpDuotone,
    "regular": SignalAltSlashIconRegularSharpDuotone,
    "solid": SignalAltSlashIconSolidSharpDuotone,
    "thin": SignalAltSlashIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": SignalAltSlashIconDuoRegularSlab,
    "press-duo-regular": SignalAltSlashIconPressDuoRegularSlab,
    "press-regular": SignalAltSlashIconPressRegularSlab,
    "regular": SignalAltSlashIconRegularSlab,
  },
};

export const SignalAltSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
