function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return new Date(obj.getTime());
  if (Array.isArray(obj)) return obj.map(item => deepClone(item));
  const cloned = {};
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      cloned[key] = deepClone(obj[key]);
    }
  }
  return cloned;
}

function HuesoElote(spec = {}) {
  this.color = spec.color ?? 'amallillo';
  this.firmeza = spec.firmeza ?? 'firme';
  this.largo = spec.largo ?? 12; // cm
  this.semillasRestantes = spec.semillasRestantes ? deepClone(spec.semillasRestantes) : [];
}

HuesoElote.prototype.describe = function() {
  return `Hueso: color=${this.color}, firmeza=${this.firmeza}, largo=${this.largo}cm, semillasRestantes=${this.semillasRestantes.length}`;
};

HuesoElote.prototype.removeSemilla = function() {
  return this.semillasRestantes.pop();
};

HuesoElote.prototype.clone = function() {
  return new HuesoElote({
    color: deepClone(this.color),
    firmeza: deepClone(this.firmeza),
    largo: deepClone(this.largo),
    semillasRestantes: deepClone(this.semillasRestantes)
  });
};

function Elote(spec = {}) {
  this.tipo = spec.tipo ?? 'Tierno';
  this.cocido = spec.cocido ?? true;
  this.condimentos = spec.condimentos ? deepClone(spec.condimentos) : ['mantequilla'];
  this.hueso = spec.hueso ? spec.hueso : null;
}

Elote.prototype.addCondimento = function(cond) {
  this.condimentos.push(cond);
};

Elote.prototype.removeCondimento = function(cond) {
  const idx = this.condimentos.indexOf(cond);
  if (idx >= 0) this.condimentos.splice(idx, 1);
};

Elote.prototype.describe = function() {
  const huesoDesc = this.hueso ? this.hueso.describe() : 'sin hueso';
  return `Elote: tipo=${this.tipo}, cocido=${this.cocido}, condimentos=[${this.condimentos.join(', ')}], ${huesoDesc}`;
};

Elote.prototype.clone = function() {
  return new Elote({
    tipo: deepClone(this.tipo),
    cocido: deepClone(this.cocido),
    condimentos: deepClone(this.condimentos),
    hueso: this.hueso && typeof this.hueso.clone === 'function' ? this.hueso.clone() : null
  });
};

function PrototypeRegistry() {
  this._prototypes = {};
}

PrototypeRegistry.prototype.register = function(key, prototypeObj) {
  if (!key) throw new Error('Se requiere una clave para registrar un prototipo.');
  if (!prototypeObj || typeof prototypeObj.clone !== 'function') {
    throw new Error('El prototipo debe exponer un método clone().');
  }
  this._prototypes[key] = prototypeObj;
};

PrototypeRegistry.prototype.clone = function(key, overrides = {}) {
  const proto = this._prototypes[key];
  if (!proto) throw new Error(`No existe el prototipo registrado con la clave '${key}'.`);
  const cloned = proto.clone();
  for (const k in overrides) {
    if (Object.prototype.hasOwnProperty.call(overrides, k)) {
      cloned[k] = overrides[k];
    }
  }
  return cloned;
};

(function demo() {
  const registry = new PrototypeRegistry();
  const huesoProto = new HuesoElote({
    color: 'blanco-amarillento',
    firmeza: 'medio',
    largo: 10,
    semillasRestantes: ['s1', 's2', 's3', 's4']
  });
  const eloteProto = new Elote({
    tipo: 'Dulce',
    cocido: true,
    condimentos: ['mantequilla', 'sal'],
    hueso: huesoProto
  });
  registry.register('hueso-default', huesoProto);
  registry.register('elote-dulce', eloteProto);
  const miElote1 = registry.clone('elote-dulce');
  console.log('miElote1 (inicial):', miElote1.describe());
  miElote1.addCondimento('limón');
  const sem = miElote1.hueso.removeSemilla();
  console.log('Semilla removida de miElote1.hueso:', sem);
  console.log('miElote1 (después):', miElote1.describe());
  const miElote2 = registry.clone('elote-dulce');
  console.log('miElote2 (debería tener semillas completas):', miElote2.describe());
  console.log('Prototipo original huesoProto (no debe haberse modificado):', huesoProto.describe());
  const eloteAsado = registry.clone('elote-dulce', { tipo: 'Asado', cocido: false });
  console.log('eloteAsado:', eloteAsado.describe());
})();

